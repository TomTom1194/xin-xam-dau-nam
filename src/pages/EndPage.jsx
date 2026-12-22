import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGame } from '../game/context'
import { getMusic, playMusic, stopMusic } from '../game/audio'
import Branch from '../components/Branch'
import Fireworks from '../components/Fireworks'
import GiftArt from '../components/GiftArt'
import './EndPage.css'

export default function EndPage() {
  const { event, fortune, gift, newTurn } = useGame()
  const navigate = useNavigate()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const m = getMusic(event.music)
    const sync = () => setPlaying(!m.paused)
    m.addEventListener('play', sync)
    m.addEventListener('pause', sync)
    playMusic(event.music).then(sync)
    return () => {
      m.removeEventListener('play', sync)
      m.removeEventListener('pause', sync)
      stopMusic()
    }
  }, [event.music])

  const toggle = () => {
    if (playing) getMusic(event.music).pause()
    else playMusic(event.music)
  }

  const again = () => {
    newTurn()
    navigate('/')
  }

  return (
    <section className="end container-xl">
      <Fireworks />
      <Branch type="dao" className="branch-left" />
      <Branch type="mai" className="branch-right" />

      <div className="end-body">
        <h1>
          {event.ending.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="lead-text">{event.ending.message}</p>

        {fortune && gift ? (
          <div className="ticket">
            <GiftArt gift={gift} size={104} />
            <div>
              <h2>{gift.name}</h2>
              <p>Quẻ số {fortune.number}, {fortune.name}</p>
              <p className="ticket-claim">{event.ending.claim}</p>
            </div>
          </div>
        ) : (
          <p>
            Bạn chưa mở quà.{' '}
            {fortune ? <Link to="/mo-qua">Đi mở quà</Link> : <Link to="/rut-xam">Đi rút xăm</Link>}
          </p>
        )}

        <div className="end-actions">
          <button type="button" className="btn btn-tet" onClick={toggle}>
            <span className={`bars ${playing ? 'on' : ''}`} aria-hidden="true"><i /><i /><i /></span>
            {playing ? 'Tắt nhạc' : 'Bật nhạc xuân'}
          </button>
          <button type="button" className="btn btn-tet btn-tet-line" onClick={again}>Lượt chơi mới</button>
        </div>
      </div>
    </section>
  )
}
