import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useGame } from '../game/context'
import { remaining } from '../game/rules'
import { playMusic } from '../game/audio'
import { reducedMotion } from '../game/motion'
import EnvelopeMark from '../components/EnvelopeMark'
import GiftArt from '../components/GiftArt'
import './GiftPage.css'

const WORDS = ['Phúc', 'Lộc', 'Thọ', 'Tài', 'An', 'Phát'] // dùng khi event.json không có "envelopes"
const PETALS = ['#ffc72c', '#d3202c', '#fff6dc', '#ff7f98']

export default function GiftPage() {
  const { event, fortune, gift, gifts, given, openGift, resetGifts } = useGame()
  const navigate = useNavigate()
  const [picked, setPicked] = useState(gift ? 2 : null)
  const [done, setDone] = useState(Boolean(gift))
  const words = [...(event.envelopes ?? []), ...WORDS].slice(0, 6)
  const table = useRef(null)
  const timer = useRef(0)

  useEffect(() => {
    AOS.init({ duration: 500, once: true, offset: 40, disable: reducedMotion })
    return () => clearTimeout(timer.current)
  }, [])

  const choose = (i) => {
    if (picked !== null || !fortune) return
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
    setPicked(null)
    setDone(false)
  }

  const finish = () => {
    playMusic(event.music)
    navigate('/ket-thuc')
  }

  const shown = done && gift
  let sub = 'Bạn cần rút xăm trước khi mở quà.'
  if (shown) sub = gift.description
  else if (fortune) sub = 'Bên trong là phần quà của bạn. Đã mở rồi thì không đổi được đâu nhé.'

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
              className={`envelope e${i} ${picked === i ? 'picked' : ''}`}
              disabled={!fortune || picked !== null}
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
          {!fortune && <Link to="/rut-xam" className="btn btn-tet btn-tet-red">Đi rút xăm</Link>}
          {shown && (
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

// Cánh hoa tung ra khi quà lộ diện
function scatter(host) {
  if (!host) return
  for (let i = 0; i < 34; i++) {
    const el = document.createElement('i')
    el.className = 'petal'
    el.style.background = PETALS[i % PETALS.length]
    host.append(el)
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6
    const d = 130 + Math.random() * 190
    const x = Math.cos(a) * d
    const y = Math.sin(a) * d
    const spin = (Math.random() - 0.5) * 900
    const remove = () => el.remove()
    el.animate(
      [
        { transform: 'translate3d(0,0,0) rotate(0deg) scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
        {
          transform: `translate3d(${x}px,${y}px,0) rotate(${spin * 0.6}deg) scale(1)`,
          opacity: 1, offset: 0.35, easing: 'cubic-bezier(.4,0,.8,.7)',
        },
        { transform: `translate3d(${x * 1.25}px,${y + 330}px,0) rotate(${spin}deg) scale(.9)`, opacity: 0 },
      ],
      { duration: 1900 + Math.random() * 1100, fill: 'forwards' },
    ).finished.then(remove, remove)
  }
}
