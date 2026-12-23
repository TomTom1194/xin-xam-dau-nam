import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chime, clack } from '../game/audio'
import { reducedMotion } from '../game/motion'
import { letterTiles, wordTiles } from '../game/tiles'
import Slip from './Slip'
import './Puzzle.css'

const same = (a, b) => a.toLowerCase() === b.toLowerCase()

// Mỗi nhóm là một tiếng. Câu đố ghép từng chữ cái, thành ngữ (byWord) ghép từng tiếng.
function build(item, byWord, others, count) {
  const words = item.answer.normalize('NFC').split(' ')
  const decoys = [...(item.decoys ?? [])]
  if (byWord) return { groups: [words], letters: words, tiles: wordTiles(words, decoys, others, count) }
  const groups = words.map((w) => [...w])
  const letters = groups.flat()
  return { groups, letters, tiles: letterTiles(letters, decoys, count) }
}

export default function Puzzle({ item, byWord, others, tileCount, label, tries, part, onWin, onLose, onMiss }) {
  const [{ groups, letters, tiles }] = useState(() => build(item, byWord, others, tileCount))
  const [placed, setPlaced] = useState(() => letters.map(() => null)) // chỉ số ô chữ trong từng chỗ trống
  const [left, setLeft] = useState(tries)
  const [result, setResult] = useState('') // '', 'right', 'wrong'
  const slots = useRef([])
  const flight = useRef(null)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Ô chữ bay từ khay lên chỗ trống
  useLayoutEffect(() => {
    if (!flight.current) return
    const { from, slot } = flight.current
    flight.current = null
    const el = slots.current[slot]?.firstElementChild
    if (!el || reducedMotion()) return
    const to = el.getBoundingClientRect()
    el.animate(
      [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(1.06)` },
        { transform: 'none' },
      ],
      { duration: 260, easing: 'cubic-bezier(.25,.9,.3,1)' },
    )
  }, [placed])

  const place = (tile, e) => {
    const slot = placed.indexOf(null)
    if (slot < 0 || result) return
    flight.current = { from: e.currentTarget.getBoundingClientRect(), slot }
    const next = placed.with(slot, tile)
    setPlaced(next)
    clack(0.5)
    if (next.includes(null)) return

    if (next.every((t, i) => same(tiles[t], letters[i]))) {
      setResult('right')
      timer.current = setTimeout(() => {
        chime(true)
        timer.current = setTimeout(onWin, 900)
      }, 260)
      return
    }
    setResult('wrong')
    timer.current = setTimeout(() => {
      chime(false)
      onMiss()
      setLeft(left - 1)
      timer.current = setTimeout(() => {
        if (left <= 1) return onLose()
        setPlaced(letters.map(() => null))
        setResult('')
      }, 900)
    }, 260)
  }

  const take = (slot) => {
    if (result || placed[slot] === null) return
    setPlaced(placed.with(slot, null))
    clack(0.3)
  }

  const offsets = groups.map((_, g) => groups.slice(0, g).flat().length)

  return (
    <Slip label={label}>
      <h1 className="clue">
        {item.clue.map((line, i) => (
          <span key={line}><mark className={part === i ? 'being-read' : ''}>{line}</mark></span>
        ))}
      </h1>

      <div className={`answer ${byWord ? 'by-word' : ''} ${result}`}>
        {groups.map((group, g) => (
          <div className="answer-word" key={g}>
            {group.map((_, k) => {
              const slot = offsets[g] + k
              const tile = placed[slot]
              return (
                <button
                  key={slot}
                  type="button"
                  className="slot"
                  ref={(el) => {
                    slots.current[slot] = el
                  }}
                  disabled={tile === null || Boolean(result)}
                  onClick={() => take(slot)}
                  aria-label={tile === null ? `Chỗ trống ${slot + 1}` : `Bỏ chữ ${tiles[tile]}`}
                >
                  {tile !== null && <span className="tile">{tiles[tile]}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className={`tray ${byWord ? 'by-word' : ''}`}>
        {tiles.map((t, i) => (
          <button
            key={i}
            type="button"
            className="tile"
            disabled={placed.includes(i) || Boolean(result)}
            data-used={placed.includes(i)}
            onClick={(e) => place(i, e)}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="tries" aria-live="polite">
        {left > 0 ? `Còn ${left} lần thử` : 'Hết lần thử'}
      </p>
    </Slip>
  )
}
