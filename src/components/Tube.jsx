import { CHOSEN, STICKS } from './sticks'
import Stick from './Stick'
import './Tube.css'

export default function Tube({ ref, stickRef }) {
  return (
    <div className="tube" ref={ref}>
      <svg className="tube-layer" viewBox="0 0 200 340" aria-hidden="true">
        <ellipse cx="100" cy="122" rx="84" ry="20" fill="#4a040b" stroke="var(--ink)" strokeWidth="4" />
      </svg>
      <div className="tube-sticks">
        {STICKS.map((s, i) => (
          <span
            key={i}
            className={`stick-slot ${i === CHOSEN ? 'is-chosen' : ''}`}
            style={{ '--x': `${s.x}px`, '--h': `${s.h}px`, '--a': `${s.a}deg` }}
          >
            <span className="stick-move" ref={stickRef && ((el) => stickRef(i, el))}>
              <Stick />
            </span>
          </span>
        ))}
      </div>
      <svg className="tube-layer" viewBox="0 0 200 340" aria-hidden="true">
        <path
          d="M16 122c0 11 38 20 84 20s84-9 84-20l-8 190c0 11-34 20-76 20s-76-9-76-20z"
          fill="#d3202c" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round"
        />
        <path d="M150 137c14-3 26-7 32-12l-8 187c-3 7-14 12-30 16z" fill="#a50e1a" />
        <path
          d="M17 146c6 10 41 18 83 18s77-8 83-18l-1 20c-6 10-41 18-82 18s-76-8-82-18z"
          fill="#ffc72c" stroke="var(--ink)" strokeWidth="3"
        />
        <path
          d="M23 288c6 9 38 16 77 16s71-7 77-16l-1 20c-4 10-37 17-76 17s-72-7-76-17z"
          fill="#ffc72c" stroke="var(--ink)" strokeWidth="3"
        />
        <path d="M100 188l46 46-46 46-46-46z" fill="#ffc72c" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 197l37 37-37 37-37-37z" fill="none" stroke="#b30f1b" strokeWidth="2" />
        <text x="100" y="244" textAnchor="middle" className="tube-word">Lộc</text>
      </svg>
    </div>
  )
}
