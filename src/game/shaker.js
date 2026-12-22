// Mô phỏng vật lý cho ống xăm: ống nối với tay bằng lò xo, từng thẻ xăm nảy và lắc riêng.
// Ghi thẳng transform vào DOM mỗi khung hình nên React không phải render lại khi đang lắc.
const STEP = 1 / 120
const FULL_DISTANCE = 2300 // tổng quãng đường lắc (px) để một thẻ rơi ra
const clamp = (v, m) => Math.max(-m, Math.min(m, v))

export function createShaker({ tube, sticks, chosen, meter, reach, onClack, onFull }) {
  const s = { x: 0, v: 0, target: 0, tilt: 0, tiltV: 0, energy: 0, auto: false, t: 0, full: false }
  const bits = sticks.map((_, i) => ({ y: 0, v: 0, a: 0, av: 0, k: 210 + ((i * 37) % 90) }))
  let raf = 0
  let last = 0
  let bank = 0

  function step(dt) {
    if (s.auto) {
      s.t += dt
      s.target = Math.sin(s.t * Math.PI * 2 * 2.5) * 66 * Math.min(1, s.t / 0.6)
    }
    const before = s.v
    const acc = (s.target - s.x) * 420 - s.v * 22
    s.v += acc * dt
    s.x += s.v * dt
    if (before * s.v < 0 && Math.abs(s.x) > 18) onClack?.(Math.min(1, Math.abs(s.x) / 80))

    const tiltTo = clamp(s.x * 0.12 - s.v * 0.004, 15)
    s.tiltV += ((tiltTo - s.tilt) * 300 - s.tiltV * 22) * dt
    s.tilt += s.tiltV * dt

    bits.forEach((b) => {
      const aTo = clamp(-acc * 0.00035, 4)
      b.av += ((aTo - b.a) * b.k - b.av * 13) * dt
      b.a += b.av * dt
      if (b.y <= 0.5 && Math.abs(acc) > 4500 && Math.random() < 0.1) {
        b.v = Math.min(240, Math.random() * Math.abs(acc) * 0.016)
      }
      b.v -= 1500 * dt
      b.y += b.v * dt
      if (b.y < 0) {
        b.y = 0
        b.v = Math.abs(b.v) > 40 ? -b.v * 0.3 : 0
      }
    })

    if (!s.full) {
      const speed = Math.abs(s.v)
      s.energy = Math.max(0, s.energy + (speed > 40 ? (speed * dt) / FULL_DISTANCE : -0.12 * dt))
      if (s.energy >= 1) {
        s.full = true
        s.auto = false
        s.target = 0
        paint()
        onFull?.(s.tilt + bits[chosen].a)
      }
    }
  }

  function paint() {
    tube.style.transform = `translate3d(${s.x}px,0,0) rotate(${s.tilt}deg)`
    bits.forEach((b, i) => {
      const lift = i === chosen ? s.energy * s.energy * 74 : 0
      sticks[i].style.transform = `translate3d(0,${-(b.y + lift)}px,0) rotate(${b.a}deg)`
    })
    meter.style.strokeDashoffset = 1 - Math.min(1, s.energy)
  }

  function frame(now) {
    bank += Math.min(0.05, (now - (last || now)) / 1000)
    last = now
    while (bank >= STEP) {
      step(STEP)
      bank -= STEP
    }
    paint()
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  return {
    pull: (dx) => {
      if (!s.full && !s.auto) s.target = clamp(dx, reach)
    },
    release: () => {
      if (!s.auto) s.target = 0
    },
    shake: () => {
      if (!s.full) s.auto = true
    },
    stop: () => cancelAnimationFrame(raf),
  }
}

// Quỹ đạo thẻ xăm: vọt khỏi ống, rơi theo trọng lực, nảy một lần rồi nằm yên.
export function flightFrames(x0, y0, a0, x1, y1) {
  const g = 2100
  const vy = -640
  const fall = (-vy + Math.sqrt(vy * vy + 2 * g * (y1 - y0))) / g
  const hop = 0.24
  const a1 = 442
  const total = fall + hop
  const at = (x, y, a) => `translate3d(${x}px,${y}px,0) rotate(${a}deg) scale(1)`
  const frames = []
  const n = 60
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * total
    if (t < fall) {
      const p = t / fall
      const y = y0 + vy * t + (g * t * t) / 2
      frames.push({ transform: at(x0 + (x1 - x0) * 0.9 * p, y, a0 + (a1 - a0) * p) })
    } else {
      const p = (t - fall) / hop
      frames.push({ transform: at(x0 + (x1 - x0) * (0.9 + 0.1 * p), y1 - 88 * p * (1 - p), a1 + 8 * p) })
    }
  }
  return { frames, duration: total * 1000, rest: at(x1, y1, a1 + 8) }
}
