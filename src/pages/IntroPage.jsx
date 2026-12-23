import { Link } from 'react-router-dom'
import { useGame } from '../game/context'
import Drum from '../components/Drum'
import Tube from '../components/Tube'
import './IntroPage.css'

export default function IntroPage() {
  const { event, newTurn } = useGame()

  return (
    <>
      <section className="hero container-xl">
        <div className="row align-items-center">
          <div className="col-lg-7 hero-copy">
            <h1>
              {event.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="lead-text">{event.intro}</p>
            {(event.time || event.place) && (
              <p className="hero-when">
                {event.time && <span>{event.time}</span>}
                {event.place && <span>{event.place}</span>}
              </p>
            )}
            <Link to="/rut-xam" className="btn btn-tet btn-start" onClick={newTurn}>Vào rút xăm</Link>
          </div>
          <div className="col-lg-5 hero-art">
            <Drum />
            <Tube />
          </div>
        </div>
      </section>

      <section className="how">
        <div className="container-xl">
          <h2>Cách chơi</h2>
          <ol className="row steps">
            {event.steps.map((s, i) => (
              <li className="col-md-4" key={s.title}>
                <span className="step-no" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="how-note">{event.note}</p>
        </div>
      </section>
    </>
  )
}
