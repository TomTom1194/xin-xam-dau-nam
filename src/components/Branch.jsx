function Blossom({ x, y, s, r, petal, heart }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cy="-13" r="10.5" fill={petal} stroke="var(--ink)" strokeWidth="2" transform={`rotate(${a})`} />
      ))}
      <circle r="9" fill={petal} />
      <circle r="5" fill={heart} />
    </g>
  )
}

// [x, y, tỉ lệ, góc xoay]
const FLOWERS = [
  [96, 316, 1.2, 10], [150, 262, 0.9, 40], [70, 238, 1, 0], [196, 218, 1.25, 20], [128, 176, 0.8, 55],
  [262, 196, 0.85, 12], [238, 132, 1.1, 30], [172, 96, 0.9, 5], [318, 150, 1, 48], [292, 74, 0.8, 22],
  [40, 168, 0.75, 33],
]
const BUDS = [[128, 128], [342, 118], [214, 62], [22, 122], [290, 218], [318, 48]]

// type: "dao" (đào, hồng) hoặc "mai" (mai, vàng)
export default function Branch({ type, className = '' }) {
  const petal = type === 'dao' ? '#ff9db2' : '#ffc72c'
  const heart = type === 'dao' ? '#c4122a' : '#b3561b'
  return (
    <svg className={`branch ${className}`} viewBox="0 0 360 400" aria-hidden="true">
      <g fill="none" stroke="#3d0208" strokeLinecap="round">
        <path d="M-10 400C60 350 90 300 150 262S220 170 300 150" strokeWidth="13" />
        <path d="M80 322C60 270 80 230 40 168L22 122" strokeWidth="8" />
        <path d="M150 262c10-50-30-70-22-134" strokeWidth="7" />
        <path d="M196 218c30-40 30-70 42-86s50-30 80-84" strokeWidth="7" />
        <path d="M238 132c-20-20-40-24-66-36M238 132c-6-30-16-50-24-70M190 224c40 0 60-14 100-6M300 150l42-32" strokeWidth="5" />
      </g>
      {BUDS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={petal} stroke="var(--ink)" strokeWidth="2" />
      ))}
      {FLOWERS.map(([x, y, s, r]) => (
        <Blossom key={`${x}-${y}`} x={x} y={y} s={s} r={r} petal={petal} heart={heart} />
      ))}
    </svg>
  )
}
