import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGame } from '../game/context'
import { createShaker, flightFrames } from '../game/shaker'
import { clack } from '../game/audio'
import { reducedMotion, wait } from '../game/motion'
import { CHOSEN } from '../components/sticks'
import { scatter } from '../game/scatter'
import { answerScript, clueScript } from '../game/script'
import { unlockVoice, useReader } from '../game/reader'
import Drum from '../components/Drum'
import Goat from '../components/Goat'
import Puzzle from '../components/Puzzle'
import Stick from '../components/Stick'
import Tube from '../components/Tube'
import Slip from '../components/Slip'
import './DrawPage.css'

export default function DrawPage() {
  const { rules, stage, riddle, idiom, idioms, myGifts, drawRiddle, takeRisk, setStage, newTurn } = useGame()
  // Trong vòng 1. ready: chờ lắc, auto: ống tự lắc, flying: thẻ đang bay, riddle: giải đố, failed: hết lần thử
  const [phase, setPhase] = useState('ready')
  const [missed, setMissed] = useState(false)
  const [revealed, setRevealed] = useState(false) // người dẫn game đã cho hiện đáp án
  const mouth = useRef(null)
  const main = useRef(null)
  const { part, reading, start, stop } = useReader(mouth)
  const view = stage === 'none' ? phase : stage

  // Thầy đồ đọc câu đố khi tờ giấy mở ra, và đọc đáp án cùng lời chúc khi có kết quả
  const script = useMemo(() => {
    if (view === 'riddle') return clueScript('do', riddle)
    if (view === 'risk') return clueScript('tn', idiom)
    if (view === 'won1') return answerScript('do', riddle)
    if (view === 'won2') return answerScript('tn', idiom)
    // Thua thì chờ người dẫn game công bố rồi thầy đồ mới đọc
    if (view === 'failed' && revealed) return answerScript('do', riddle)
    if (view === 'lost2' && revealed) return answerScript('tn', idiom)
    return null
  }, [view, revealed, riddle, idiom])

  useEffect(() => {
    if (!script) return
    const timer = setTimeout(() => start(script), 1300)
    return () => {
      clearTimeout(timer)
      stop()
    }
  }, [script, start, stop])

  const win = (next) => {
    setStage(next)
    if (!reducedMotion()) scatter(main.current)
  }
  const miss = () => {
    setMissed(true)
    setTimeout(() => setMissed(false), 900)
  }
  const risk = () => {
    setRevealed(false)
    takeRisk()
  }
  const drawAgain = () => {
    setRevealed(false)
    setPhase('ready')
  }
  const restart = () => {
    newTurn()
    drawAgain()
  }

  let mood = 'idle'
  if (missed) mood = 'no'
  else if (reading) mood = 'reading'
  else if (view === 'auto') mood = 'excited'

  const shaking = ['ready', 'auto', 'flying'].includes(view)
  const puzzle = { tries: rules.riddleTries, part, onMiss: miss }
  const opened = myGifts.length > 0

  return (
    <section className={`draw container-xl ${shaking ? '' : 'has-slip'}`}>
      <div className="draw-goat">
        <Goat mood={mood} mouthRef={mouth} />
      </div>
      <div className="draw-main" ref={main}>
        {shaking && <Shaking phase={phase} setPhase={setPhase} drawRiddle={drawRiddle} />}

        {view === 'riddle' && (
          <Puzzle
            {...puzzle}
            item={riddle}
            tileCount={rules.riddleTiles}
            label={`Câu đố số ${riddle.number}: một từ về ngày Tết`}
            onWin={() => win('won1')}
            onLose={() => setPhase('failed')}
          />
        )}

        {view === 'risk' && (
          <Puzzle
            {...puzzle}
            key="risk"
            byWord
            item={idiom}
            others={idioms}
            tileCount={rules.idiomTiles}
            tries={rules.idiomTries}
            label={`Take risk, câu số ${idiom.number}: thành ngữ ${idiom.answer.split(' ').length} tiếng`}
            onWin={() => win('won2')}
            onLose={() => setStage('lost2')}
          />
        )}

        {view === 'failed' && !revealed && (
          <Slip key="failed" label={`Câu đố số ${riddle.number}`}>
            <h1>Hết lần thử rồi</h1>
            <p className="wish">Mời người dẫn game công bố đáp án. Sau đó bạn rút thẻ khác để thử lại nhé.</p>
          </Slip>
        )}

        {view === 'failed' && revealed && (
          <Answer key="failed-answer" label={`Đáp án câu đố số ${riddle.number}`} item={riddle} part={part} />
        )}

        {view === 'won1' && (
          <Answer key="won1" seal="Đúng rồi" label={`Câu đố số ${riddle.number}`} item={riddle} part={part}>
            {!opened && (
              <p className="risk">
                Bạn được mở 1 phong bao. Muốn take risk không? Giải đúng thành ngữ thì được
                mở {rules.riskEnvelopes} phong bao, giải sai thì chỉ còn quà may mắn.
              </p>
            )}
          </Answer>
        )}

        {view === 'won2' && (
          <Answer key="won2" seal="Quá giỏi" label="Take risk thành công" item={idiom} part={part}>
            <p className="risk">Bạn được mở {rules.riskEnvelopes} phong bao.</p>
          </Answer>
        )}

        {view === 'lost2' && !revealed && (
          <Slip key="lost2" label={`Take risk, câu số ${idiom.number}`}>
            <h1>Tiếc quá</h1>
            <p className="wish">Mời người dẫn game công bố đáp án. Bạn vẫn còn 1 phong bao may mắn đang chờ.</p>
          </Slip>
        )}

        {view === 'lost2' && revealed && (
          <Answer key="lost2-answer" label={`Đáp án take risk, câu số ${idiom.number}`} item={idiom} part={part}>
            <p className="risk">Bạn vẫn còn 1 phong bao may mắn đang chờ.</p>
          </Answer>
        )}

        {!shaking && (
          <div className="slip-actions">
            {view === 'failed' && (
              <button type="button" className="btn btn-tet btn-tet-red" onClick={drawAgain}>
                Rút thẻ khác
              </button>
            )}
            {['won1', 'won2', 'lost2'].includes(view) && (
              <Link to="/mo-qua" className="btn btn-tet btn-tet-red">
                {opened ? 'Xem quà của bạn' : 'Đi mở quà'}
              </Link>
            )}
            {view === 'won1' && !opened && (
              <button type="button" className="btn btn-tet btn-tet-green" onClick={risk}>Take risk</button>
            )}
            {(view === 'failed' || view === 'lost2') && !revealed && (
              <button type="button" className="btn btn-tet" onClick={() => setRevealed(true)}>Hiện đáp án</button>
            )}
            {script && (
              <button type="button" className="btn btn-tet" onClick={() => (reading ? stop() : start(script))}>
                {reading ? 'Dừng đọc' : 'Nghe đọc lại'}
              </button>
            )}
            {opened && (
              <button type="button" className="btn btn-tet" onClick={restart}>Lượt chơi mới</button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function Answer({ label, seal, item, part, children }) {
  return (
    <Slip label={label} seal={seal}>
      <h1><mark className={part === 0 ? 'being-read' : ''}>{item.answer}</mark></h1>
      <p className="wish"><mark className={part === 1 ? 'being-read' : ''}>{item.wish}</mark></p>
      {children}
    </Slip>
  )
}

function Shaking({ phase, setPhase, drawRiddle }) {
  const stage = useRef(null)
  const tubeWrap = useRef(null)
  const tube = useRef(null)
  const sticks = useRef([])
  const meter = useRef(null)
  const flyer = useRef(null)
  const flyerNo = useRef(null)
  const shaker = useRef(null)
  const grab = useRef(null)
  // Giữ hàm mới nhất trong ref để việc lưu câu đố không khởi động lại mô phỏng giữa chừng
  const draw = useRef(drawRiddle)

  useEffect(() => {
    draw.current = drawRiddle
  }, [drawRiddle])

  useEffect(() => {
    let alive = true

    async function dropStick(angle) {
      setPhase('flying')
      const riddle = draw.current()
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
      flyerNo.current.textContent = riddle.number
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
      if (alive) setPhase('riddle')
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
      drawRiddle()
      setPhase('riddle')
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
      <h1 className={flying ? 'gone' : ''}>Lắc ống xăm để nhận câu{'\u00a0'}đố</h1>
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
