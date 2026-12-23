// Nhạc xuân: một phần tử audio dùng chung, được bật ngay trong cú bấm sang trang cuối
// vì trình duyệt chỉ cho phát tiếng sau thao tác của người dùng.
let music
let fade = 0

export function getMusic(src) {
  if (!music) {
    music = new Audio(`${import.meta.env.BASE_URL}${src}`)
    music.loop = true
    music.preload = 'auto'
  }
  return music
}

function fadeTo(volume, done) {
  clearInterval(fade)
  fade = setInterval(() => {
    const gap = volume - music.volume
    if (Math.abs(gap) <= 0.04) {
      music.volume = volume
      clearInterval(fade)
      done?.()
    } else {
      music.volume += Math.sign(gap) * 0.04
    }
  }, 50)
}

export function playMusic(src) {
  const m = getMusic(src)
  if (m.paused) m.volume = 0
  fadeTo(0.75)
  return m.play().catch(() => {}) // bị chặn tự phát: nút "Bật nhạc xuân" vẫn dùng được
}

export function stopMusic() {
  if (music && !music.paused) fadeTo(0, () => music.pause())
}

// Dùng chung cho tiếng động và giọng đọc
let ctx
export function audioContext() {
  ctx ??= new AudioContext()
  return ctx
}

// Tiếng thẻ tre va vào thành ống
export function clack(strength) {
  try {
    audioContext().resume()
    for (let i = 0; i < 3; i++) {
      const at = ctx.currentTime + i * 0.012 + Math.random() * 0.01
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = 900 + Math.random() * 1100
      gain.gain.setValueAtTime(0.09 * strength, at)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.05)
      osc.connect(gain).connect(ctx.destination)
      osc.start(at)
      osc.stop(at + 0.06)
    }
  } catch {
    // Không có Web Audio: bỏ qua tiếng động
  }
}

// Nốt đàn báo kết quả: đúng thì đi lên theo ngũ cung, sai thì hai nốt trầm
export function chime(right) {
  try {
    audioContext().resume()
    const notes = right ? [587, 659, 784, 880, 1175] : [262, 220]
    notes.forEach((freq, i) => {
      const at = ctx.currentTime + i * (right ? 0.085 : 0.16)
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, at)
      gain.gain.exponentialRampToValueAtTime(0.16, at + 0.008)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.55)
      osc.connect(gain).connect(ctx.destination)
      osc.start(at)
      osc.stop(at + 0.6)
    })
  } catch {
    // Không có Web Audio: bỏ qua tiếng động
  }
}
