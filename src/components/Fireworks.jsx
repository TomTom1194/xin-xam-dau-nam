import { useEffect, useRef } from 'react'
import { reducedMotion } from '../game/motion'

const COLORS = ['#ffc72c', '#ff8fa6', '#fff1c4', '#ff5a4f', '#8fd694']

export default function Fireworks() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const canvas = ref.current
    const c = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let next = 0.2
    let rockets = []
    let sparks = []

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const line = (x0, y0, x1, y1) => {
      c.beginPath()
      c.moveTo(x0, y0)
      c.lineTo(x1, y1)
      c.stroke()
    }

    const launch = () => {
      const top = h * (0.1 + Math.random() * 0.3)
      rockets.push({
        x: w * (0.08 + Math.random() * 0.84),
        y: h,
        vy: -Math.sqrt(2 * 420 * (h - top)),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })
    }

    const burst = ({ x, y, color }) => {
      const n = w < 600 ? 54 : 90
      const speed = 150 + Math.random() * 130
      const ring = Math.random() < 0.3
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2
        const v = speed * (ring ? 1 : Math.sqrt(Math.random()))
        sparks.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          age: 0, life: 1.1 + Math.random() * 0.9,
          color: Math.random() < 0.2 ? '#fff1c4' : color,
        })
      }
    }

    const frame = (now) => {
      const dt = Math.min(0.04, (now - (last || now)) / 1000)
      last = now
      next -= dt
      if (next <= 0) {
        next = 0.7 + Math.random() * 0.9
        launch()
      }
      // Làm mờ dần khung trước để tạo vệt sáng, vẫn giữ nền trong suốt
      c.globalCompositeOperation = 'destination-out'
      c.globalAlpha = 1
      c.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt * 7)})`
      c.fillRect(0, 0, w, h)
      c.globalCompositeOperation = 'lighter'
      c.lineCap = 'round'

      rockets = rockets.filter((r) => {
        const y0 = r.y
        r.vy += 420 * dt
        r.y += r.vy * dt
        c.globalAlpha = 0.9
        c.strokeStyle = '#ffe08a'
        c.lineWidth = 2.5
        line(r.x, y0, r.x, r.y)
        if (r.vy < -30) return true
        burst(r)
        return false
      })

      const drag = Math.exp(-dt * 1.5)
      sparks = sparks.filter((p) => {
        p.age += dt
        const k = 1 - p.age / p.life
        if (k <= 0) return false
        const { x, y } = p
        p.vx *= drag
        p.vy = p.vy * drag + 70 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        c.globalAlpha = k
        c.strokeStyle = p.color
        c.lineWidth = 1 + 1.8 * k
        line(x, y, p.x, p.y)
        return true
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="fireworks" aria-hidden="true" />
}
