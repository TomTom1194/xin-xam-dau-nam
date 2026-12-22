// Giọng đọc của thầy đồ dê.
// Ưu tiên giọng tiếng Việt có sẵn trên máy (nâng cao độ cho dễ thương).
// Máy không có giọng Việt thì phát bản thu sẵn trong public/audio/que.
import { useCallback, useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { audioContext } from './audio'

const PITCH = 1.55 // 1 là giọng thường, cao nhất là 2
const RATE = 0.95

// Mỗi phần tử ứng với một đoạn trên quẻ: tên quẻ, 2 câu thơ, 4 lời giải
export const fortuneScript = (f) => [
  `Quẻ số ${f.number}. ${f.name}. ${f.grade}.`,
  ...f.verse.map((line) => `${line}.`),
  `Công việc. ${f.work}`,
  `Tài lộc. ${f.money}`,
  `Sức khỏe. ${f.health}`,
  `Gia đạo. ${f.home}`,
]

const synth = window.speechSynthesis
const vietnameseVoice = () => synth?.getVoices().find((v) => /^vi\b/i.test(v.lang.replace('_', '-')))

// Gọi trong thao tác bấm của người chơi, để trình duyệt cho phép phát tiếng sau đó
export function unlockVoice() {
  synth?.getVoices()
  try {
    audioContext().resume()
  } catch {
    // Không có Web Audio: vẫn còn giọng của máy
  }
}

// Trả về true nếu đọc được, false nếu giọng của máy không phát ra
function speakWithDevice(voice, parts, { onPart, setTalking, signal }) {
  return new Promise((resolve) => {
    let started = false
    let index = 0
    let current // giữ tham chiếu, vì Chrome có thể dọn mất và không báo khi đọc xong
    const finish = (ok) => {
      clearTimeout(watchdog)
      setTalking(false)
      resolve(ok)
    }
    const watchdog = setTimeout(() => {
      if (started) return
      synth.cancel()
      finish(false)
    }, 2500)
    const next = () => {
      if (signal.aborted) return finish(true)
      if (index >= parts.length) return finish(true)
      const i = index++
      current = new SpeechSynthesisUtterance(parts[i])
      current.voice = voice
      current.lang = voice.lang
      current.pitch = PITCH
      current.rate = RATE
      current.onstart = () => {
        started = true
        if (signal.aborted) return
        onPart(i)
        setTalking(true)
      }
      current.onend = () => {
        // Có trình duyệt báo xong ngay mà không hề phát tiếng
        if (!started) return finish(signal.aborted)
        setTalking(false)
        next()
      }
      current.onerror = () => finish(started || signal.aborted)
      synth.speak(current)
    }
    signal.addEventListener('abort', () => {
      synth.cancel()
      finish(true)
    })
    synth.cancel()
    next()
  })
}

async function playRecording(number, parts, { onPart, setLevel, signal }) {
  const base = import.meta.env.BASE_URL
  const { data } = await axios.get(`${base}data/voices.json`, { signal })
  const voice = data[number]
  // Lời trong fortunes.json đã sửa thì bản thu không còn khớp
  if (!voice || voice.parts.some((p, i) => p.text !== parts[i])) return
  const file = await axios.get(`${base}${voice.file}`, { responseType: 'arraybuffer', signal })
  const ctx = audioContext()
  const buffer = await ctx.decodeAudioData(file.data)
  if (signal.aborted || ctx.state !== 'running') return

  await new Promise((resolve) => {
    const source = ctx.createBufferSource()
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 512
    const wave = new Uint8Array(analyser.fftSize)
    source.buffer = buffer
    source.connect(analyser).connect(ctx.destination)
    const t0 = ctx.currentTime
    let raf = 0
    let shown = -1
    const follow = () => {
      analyser.getByteTimeDomainData(wave)
      let sum = 0
      for (const v of wave) sum += (v - 128) ** 2
      setLevel(Math.min(1, Math.sqrt(sum / wave.length) / 26))
      const t = ctx.currentTime - t0
      const i = voice.parts.findLastIndex((p) => p.start <= t)
      if (i !== shown && i >= 0) onPart((shown = i))
      raf = requestAnimationFrame(follow)
    }
    source.onended = () => {
      cancelAnimationFrame(raf)
      resolve()
    }
    signal.addEventListener('abort', () => source.stop())
    source.start()
    follow()
  })
}

// part: đoạn đang đọc (-1 là chưa đọc). mouthRef: phần tử miệng của chú dê.
export function useReader(mouthRef) {
  const [part, setPart] = useState(-1)
  const [reading, setReading] = useState(false)
  const job = useRef(null)

  const stop = useCallback(() => {
    job.current?.abort()
    job.current = null
    setReading(false)
    setPart(-1)
  }, [])

  const start = useCallback(
    async (fortune) => {
      job.current?.abort()
      const control = new AbortController()
      const { signal } = control
      job.current = control
      setReading(true)

      const setLevel = (v) => {
        if (mouthRef.current) mouthRef.current.style.transform = `scaleY(${0.05 + v})`
      }
      // Giọng của máy không cho biết âm lượng, nên miệng mấp máy theo nhịp âm tiết
      let raf = 0
      const setTalking = (on) => {
        cancelAnimationFrame(raf)
        if (!on) return setLevel(0)
        const flap = (now) => {
          const t = now / 1000
          setLevel(Math.abs(Math.sin(t * 13)) * (0.6 + 0.4 * Math.sin(t * 5.3)))
          raf = requestAnimationFrame(flap)
        }
        raf = requestAnimationFrame(flap)
      }

      const parts = fortuneScript(fortune)
      const tools = { onPart: setPart, setLevel, setTalking, signal }
      try {
        const voice = vietnameseVoice()
        const spoken = voice && (await speakWithDevice(voice, parts, tools))
        if (!spoken && !signal.aborted) await playRecording(fortune.number, parts, tools)
      } catch {
        // Không phát được tiếng: người chơi vẫn đọc quẻ bằng mắt
      }
      setTalking(false)
      if (job.current === control) {
        job.current = null
        setReading(false)
        setPart(-1)
      }
    },
    [mouthRef],
  )

  useEffect(() => () => job.current?.abort(), [])

  return { part, reading, start, stop }
}
