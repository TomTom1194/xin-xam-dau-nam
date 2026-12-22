// Mặt trống đồng cách điệu: ngôi sao 14 cánh và các vành hoa văn.
const star = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2 - Math.PI / 2
  const r = i % 2 ? 34 : 88
  return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`
}).join(' ')

export default function Drum({ meterRef }) {
  return (
    <svg className="drum" viewBox="-300 -300 600 600" aria-hidden="true">
      <circle r="292" fill="var(--drum)" />
      <g fill="none" stroke="var(--drum-line)">
        <circle r="262" strokeWidth="3" />
        <circle r="238" strokeWidth="20" strokeDasharray="5 11" />
        <circle r="214" strokeWidth="3" />
        <circle r="186" strokeWidth="3" />
        <circle r="168" strokeWidth="14" strokeDasharray="14 12.4" />
        <circle r="150" strokeWidth="3" />
        <circle r="112" strokeWidth="10" strokeDasharray="3 7" />
      </g>
      <polygon points={star} fill="var(--drum-line)" />
      {meterRef && (
        <circle ref={meterRef} className="drum-meter" r="279" pathLength="1" transform="rotate(-90)" />
      )}
    </svg>
  )
}
