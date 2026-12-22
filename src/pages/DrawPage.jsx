import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGame } from '../game/context'
import { createShaker, flightFrames } from '../game/shaker'
import { clack } from '../game/audio'
import { reducedMotion, wait } from '../game/motion'
import { CHOSEN } from '../components/sticks'
import { unlockVoice, useReader } from '../game/reader'
import Drum from '../components/Drum'
import Goat from '../components/Goat'
import Stick from '../components/Stick'
import Tube from '../components/Tube'
import Slip from '../components/Slip'
import './DrawPage.css'

export default function DrawPage() {
  const { fortune, drawFortune } = useGame()
  // ready: chờ lắc, auto: ống tự lắc, flying: thẻ đang bay, slip: đọc quẻ
  const [phase, setPhase] = useState('ready') // mỗi lần vào trang là một lần rút mới
  const mouth = useRef(null)
  const { part, reading, start, stop } = useReader(mouth)
  const showSlip = phase === 'slip' && fortune

  // Quẻ mở ra và đóng dấu xong thì chú dê bắt đầu đọc
  useEffect(() => {
    if (!showSlip) return
    const timer = setTimeout(() => start(fortune), 1500)
    return () => {
      clearTimeout(timer)
      stop()
    }
  }, [showSlip, fortune, start, stop])

  let mood = 'idle'
  if (reading) mood = 'reading'
  else if (phase === 'auto') mood = 'excited'

  return (
    <section className={`draw container-xl ${showSlip ? 'has-slip' : ''}`}>
      <div className="draw-goat">
        <Goat mood={mood} mouthRef={mouth} />
      </div>
      <div className="draw-main">
        {showSlip ? (
          <>
            <Slip fortune={fortune} part={part} />
            <div className="slip-actions">
              <button type="button" className="btn btn-tet" onClick={() => (reading ? stop() : start(fortune))}>
                {reading ? 'Dừng đọc' : 'Nghe đọc lại'}
              </button>
              <Link to="/mo-qua" className="btn btn-tet btn-tet-red">Đi mở quà</Link>
            </div>
          </>
        ) : (
          <Shaking phase={phase} setPhase={setPhase} drawFortune={drawFortune} />
        )}
      </div>
    </section>
  )
}

function Shaking({ phase, setPhase, drawFortune }) {
  const stage = useRef(null)
  const tubeWrap = useRef(null)
  const tube = useRef(null)
  const sticks = useRef([])
  const meter = useRef(null)
  const flyer = useRef(null)
  const flyerNo = useRef(null)
  const shaker = useRef(null)
  const grab = useRef(null)
  // Giữ hàm mới nhất trong ref để việc lưu quẻ không khởi động lại mô phỏng giữa chừng
  const draw = useRef(drawFortune)

  useEffect(() => {
    draw.current = drawFortune
  }, [drawFortune])

  useEffect(() => {
    let alive = true

    async function dropStick(angle) {
      setPhase('flying')
      const fortune = draw.current()
      const from = sticks.current[CHOSEN].getBoundingClientRect()
      const box = stage.current.getBoundingClientRect()
      const flight = flightFrames(
        from.left + from.width / 2 - box.left - box.width / 2,
        from.top + from.height / 2 - box.top - box.height / 2,
        angle,
        Math.min(box.width * 0.24, 190),
        box.height / 2 - 26,
      )

      const el = flyer.current
      flyerNo.current.textContent = fortune.number
      sticks.current[CHOSEN].style.visibility = 'hidden'
      el.style.visibility = 'visible'
      await el.animate(flight.frames, { duration: flight.duration, fill: 'forwards' }).finished
      if (!alive) return
      clack(1)
      await wait(380)
      if (!alive) return

      tubeWrap.current.animate(
        [{ transform: 'none', opacity: 1 }, { transform: 'translate3d(0,70px,0)', opacity: 0 }],
        { duration: 650, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' },
      )
      await el.animate(
        [{ transform: flight.rest }, { transform: 'translate3d(0px,0px,0) rotate(360deg) scale(1.75)' }],
        { duration: 1000, easing: 'cubic-bezier(.3,.9,.25,1)', fill: 'forwards' },
      ).finished
      await wait(450)
      if (alive) setPhase('slip')
    }

    const sim = createShaker({
      tube: tube.current,
      sticks: sticks.current,
      chosen: CHOSEN,
      meter: meter.current,
      reach: Math.min(120, (window.innerWidth - 190) / 2), // không kéo ống ra ngoài màn hình
      onClack: clack,
      onFull: dropStick,
    })
    shaker.current = sim
    return () => {
      alive = false
      sim.stop()
    }
  }, [setPhase])

  const auto = () => {
    unlockVoice()
    if (reducedMotion()) {
      drawFortune()
      setPhase('slip')
      return
    }
    setPhase('auto')
    shaker.current.shake()
  }

  const down = (e) => {
    if (phase !== 'ready') return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = e.clientX
  }
  const move = (e) => {
    if (grab.current !== null) shaker.current.pull(e.clientX - grab.current)
  }
  const up = () => {
    unlockVoice()
    grab.current = null
    shaker.current.release()
  }

  const flying = phase === 'flying'
  return (
    <>
      <h1 className={flying ? 'gone' : ''}>Nghĩ về một điều{'\u00a0'}ước, rồi lắc ống xăm</h1>
      <div className="stage" ref={stage}>
        <div className={`stage-drum ${flying ? 'dim' : ''}`}>
          <Drum meterRef={meter} />
        </div>
        <div
          className="tube-wrap"
          ref={tubeWrap}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <Tube
            ref={tube}
            stickRef={(i, el) => {
              if (el) sticks.current[i] = el
            }}
          />
        </div>
        <div className="flyer" ref={flyer} aria-hidden="true">
          <Stick noRef={flyerNo} />
        </div>
      </div>
      <div className={`draw-controls ${flying ? 'gone' : ''}`}>
        <button type="button" className="btn btn-tet btn-tet-red" onClick={auto} disabled={phase !== 'ready'}>
          {phase === 'ready' ? 'Lắc ống xăm' : 'Đang lắc…'}
        </button>
        <p>Hoặc giữ ống xăm và kéo qua lại cho đến khi vòng đỏ khép kín.</p>
      </div>
    </>
  )
}
