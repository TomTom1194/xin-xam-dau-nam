import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useGame } from '../game/context'
import { envelopesFor, remaining } from '../game/rules'
import { playMusic } from '../game/audio'
import { reducedMotion } from '../game/motion'
import { scatter } from '../game/scatter'
import EnvelopeMark from '../components/EnvelopeMark'
import GiftArt from '../components/GiftArt'
import './GiftPage.css'

// dùng khi event.json không có đủ "envelopes"
const WORDS = ['Phúc', 'Lộc', 'Thọ', 'Tài', 'An', 'Phát', 'Khang', 'Xuân', 'Hỷ', 'Vượng']

export default function GiftPage() {
  const { event, rules, stage, gifts, myGifts, given, openGift, resetGifts } = useGame()
  const navigate = useNavigate()
  const allowed = envelopesFor(stage, rules)
  const finished = allowed > 0 && myGifts.length >= allowed
  const [picked, setPicked] = useState(finished ? 2 : null)
  const [done, setDone] = useState(finished)
  const [used, setUsed] = useState([]) // các phong bao đã mở trước đó trong lượt này
  const words = [...(event.envelopes ?? []), ...WORDS].slice(0, 10)
  const table = useRef(null)
  const timer = useRef(0)

  useEffect(() => {
    AOS.init({ duration: 500, once: true, offset: 40, disable: reducedMotion })
    return () => clearTimeout(timer.current)
  }, [])

  const choose = (i) => {
    if (picked !== null || myGifts.length >= allowed) return
    openGift()
    setPicked(i)
    const still = reducedMotion()
    timer.current = setTimeout(() => {
      setDone(true)
      if (!still) scatter(table.current)
    }, still ? 0 : 1750)
  }

  const reset = () => {
    if (!window.confirm('Đặt lại toàn bộ quà về số lượng ban đầu?')) return
    clearTimeout(timer.current)
    resetGifts()
    setUsed([])
    setPicked(null)
    setDone(false)
  }

  const finish = () => {
    playMusic(event.music)
    navigate('/ket-thuc')
  }

  const nextEnvelope = () => {
    setUsed([...used, picked])
    setPicked(null)
    setDone(false)
  }

  const gift = picked === null ? null : myGifts[myGifts.length - 1]
  const shown = done && gift
  const left = allowed - myGifts.length
  let sub = 'Giải được câu đố của thầy đồ dê thì mới mở được phong bao.'
  if (shown) sub = gift.description
  else if (stage === 'risk') sub = 'Bạn đang take risk dở. Giải xong thành ngữ rồi quay lại đây nhé.'
  else if (left > 1) sub = `Bạn được mở ${left} phong bao. Mở cái đầu tiên đi nào.`
  else if (myGifts.length > 0) sub = 'Còn một phong bao nữa cho bạn.'
  else if (allowed) sub = 'Bên trong là phần quà của bạn. Đã mở rồi thì không đổi được đâu nhé.'

  return (
    <>
      <section className="container-xl gift-top">
        <h1>{shown ? gift.name : 'Chọn một phong bao'}</h1>
        <p className="gift-sub" aria-live="polite">{sub}</p>

        <div className={`table-top ${picked !== null ? 'has-pick' : ''}`} ref={table}>
          {words.map((word, i) => (
            <button
              key={i}
              type="button"
              className={`envelope e${i} ${picked === i ? 'picked' : ''} ${used.includes(i) ? 'used' : ''}`}
              disabled={!allowed || picked !== null}
              onClick={() => choose(i)}
              aria-label={`Phong bao chữ ${word}`}
            >
              <span className="env-back" />
              <span className="env-card">{picked === i && gift && <GiftArt gift={gift} size={84} />}</span>
              <span className="env-front"><EnvelopeMark word={word} index={i} /></span>
              <span className="env-flap" />
            </button>
          ))}
        </div>

        <div className="gift-action">
          {!allowed && <Link to="/rut-xam" className="btn btn-tet btn-tet-red">Đi giải câu đố</Link>}
          {shown && left > 0 && (
            <button type="button" className="btn btn-tet btn-tet-red" onClick={nextEnvelope}>Mở phong bao tiếp theo</button>
          )}
          {shown && left <= 0 && (
            <button type="button" className="btn btn-tet btn-tet-red" onClick={finish}>Nhận quà</button>
          )}
        </div>
      </section>

      <GiftList gifts={gifts} given={given} pending={done ? null : gift?.id} onReset={reset} />
    </>
  )
}

function GiftList({ gifts, given, pending, onReset }) {
  // Không để số lượng tiết lộ món quà trước khi phong bao mở xong
  const left = (g) => remaining(g, given) + (g.id === pending ? 1 : 0)
  const count = (g) => {
    if (g.quantity === null) return 'Luôn còn'
    return left(g) ? `Còn ${left(g)} trên ${g.quantity}` : 'Đã hết'
  }
  const special = gifts.filter((g) => g.special)
  const others = gifts.filter((g) => !g.special)

  return (
    <section className="gift-list">
      <div className="container-xl">
        <div className="gift-list-head">
          <h2>Quà trong các phong bao</h2>
          <button type="button" className="btn btn-tet" onClick={onReset}>Đặt lại quà</button>
        </div>
        <div className="row g-4 g-lg-5">
          {special.length > 0 && (
            <div className="col-lg-4">
              {special.map((g) => (
                <article className="gift-special" key={g.id} data-aos="zoom-in">
                  <GiftArt gift={g} size={170} />
                  <h3>{g.name}</h3>
                  <p>{g.description}</p>
                  <p className="gift-count">{count(g)}</p>
                </article>
              ))}
            </div>
          )}
          <ul className={`gift-rows ${special.length ? 'col-lg-8' : 'col-12'}`}>
            {others.map((g) => (
              <li key={g.id} className={left(g) ? '' : 'sold-out'}>
                <GiftArt gift={g} size={64} />
                <div>
                  <h3>{g.name}</h3>
                  <p>{g.description}</p>
                </div>
                <span className="gift-count">{count(g)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
