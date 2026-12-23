// Mười khuôn chữ khác nhau cho mười phong bao
const petals = Array.from({ length: 8 }, (_, i) => i * 45)

const FRAMES = [
  <g key="tron">
    <circle r="45" fill="var(--mark)" />
    <circle r="37" fill="none" stroke="var(--word)" strokeWidth="2" />
  </g>,
  <g key="thoi">
    <path d="M0-50L50 0 0 50-50 0z" fill="var(--mark)" />
    <path d="M0-41L41 0 0 41-41 0z" fill="none" stroke="var(--word)" strokeWidth="2" />
  </g>,
  <g key="hoa">
    {petals.map((a) => (
      <circle key={a} cy="-32" r="15" fill="var(--mark)" transform={`rotate(${a})`} />
    ))}
    <circle r="36" fill="var(--mark)" stroke="none" />
    <circle r="31" fill="none" stroke="var(--word)" strokeWidth="2" />
  </g>,
  <g key="cuon-thu">
    <path d="M-40-40h80v80h-80z" fill="var(--mark)" />
    <path d="M-48-50h96v13h-96zM-48 37h96v13h-96z" fill="var(--word)" />
  </g>,
  <g key="bat-giac">
    <path d="M-19-46h38l27 27v38l-27 27h-38l-27-27v-38z" fill="var(--mark)" />
    <path d="M-16-38h32l22 22v32l-22 22h-32l-22-22v-32z" fill="none" stroke="var(--word)" strokeWidth="2" />
  </g>,
  <g key="quat">
    <path d="M-37-37h74v74h-74z" fill="var(--mark)" />
    <path d="M-37-37h74v74h-74z" fill="var(--mark)" transform="rotate(45)" />
    <circle r="31" fill="none" stroke="var(--word)" strokeWidth="2" />
  </g>,
  <g key="den-long">
    <path d="M0 44v10M-8 44v8M8 44v8" />
    <path d="M-30-38h60c22 14 22 62 0 76h-60c-22-14-22-62 0-76z" fill="var(--mark)" />
    <path d="M-26-47h52v10h-52zM-26 37h52v9h-52z" fill="var(--word)" />
  </g>,
  <g key="dong-tien">
    <circle r="47" fill="var(--mark)" />
    <path d="M-32-24h64v48h-64z" fill="none" stroke="var(--word)" strokeWidth="2.5" />
    <g fill="var(--word)" stroke="none">
      <circle cy="-35" r="4" />
      <circle cy="35" r="4" />
      <circle cx="-39" r="3" />
      <circle cx="39" r="3" />
    </g>
  </g>,
  <g key="hoa-dao">
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cy="-26" r="22" fill="var(--mark)" transform={`rotate(${a})`} />
    ))}
    <circle r="33" fill="var(--mark)" stroke="none" />
  </g>,
  <g key="banh-chung">
    <path d="M-42-42h84v84h-84z" fill="var(--mark)" />
    <path d="M-15-42v20M15-42v20M-15 22v20M15 22v20M-42-22h84M-42 22h84" stroke="var(--word)" strokeWidth="2.5" />
  </g>,
]

export default function EnvelopeMark({ word, index }) {
  const size = word.length > 4 ? 20 : word.length > 3 ? 25 : 30
  return (
    <svg className="env-mark" viewBox="-56 -56 112 112" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" aria-hidden="true">
      {FRAMES[index % FRAMES.length]}
      <text y={size * 0.36} textAnchor="middle" fontSize={size} stroke="none">{word}</text>
    </svg>
  )
}
