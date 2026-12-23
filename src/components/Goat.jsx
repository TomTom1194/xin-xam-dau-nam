import './Goat.css'

const GREEN = '#1f6b3b'
const DEEP = '#174f2c'
const GOLD = '#ffc72c'
const WOOL = '#fffaf0'
const HORN = '#d9973a'

function Medallion({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={GOLD} strokeWidth="2.5">
      <circle r="14" />
      <path d="M0-8L8 0 0 8-8 0z" />
      <circle r="1.5" fill={GOLD} />
    </g>
  )
}

// Thầy đồ dê: khăn đóng, kính tròn, áo dài gấm, tay cầm bút lông và cuộn giấy.
// mood: "idle" đứng chờ, "excited" khi lắc ống xăm, "reading" khi đọc, "no" khi ghép sai.
// mouthRef trỏ tới miệng, để giọng đọc điều khiển độ mở.
export default function Goat({ mood, mouthRef }) {
  return (
    <svg
      className={`goat is-${mood}`}
      viewBox="0 0 320 440"
      role="img"
      aria-label="Thầy đồ dê đeo kính, mặc áo dài"
      stroke="var(--ink)"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="goat-all">
        {/* Quần trắng và móng */}
        <path d="M116 372h36v42h-36zM168 372h36v42h-36z" fill={WOOL} />
        <path d="M112 410h42v18h-42zM166 410h42v18h-42z" fill="#4a2a18" />

        {/* Áo dài */}
        <path d="M118 236C94 268 82 332 74 392q86 20 172 0c-8-60-20-124-44-156z" fill={GREEN} />
        <path d="M160 262c30 6 44 22 44 40 2 34 4 66 6 98" fill="none" stroke={DEEP} />
        <path d="M112 330c-6 24-9 46-11 68" fill="none" stroke={DEEP} />
        <Medallion x={156} y={318} />
        <Medallion x={122} y={368} s={0.85} />
        <Medallion x={184} y={370} s={0.85} />
        <Medallion x={222} y={358} s={0.7} />
        <g fill={GOLD} strokeWidth="2">
          <circle cx="176" cy="268" r="4.5" />
          <circle cx="194" cy="280" r="4.5" />
          <circle cx="204" cy="300" r="4.5" />
        </g>

        {/* Tay ôm cuộn giấy */}
        <g className="goat-scroll">
          <rect x="58" y="292" width="26" height="78" rx="6" fill="#ffe1e4" transform="rotate(-14 71 331)" />
          <path d="M55 306l25-6M63 352l25-6" stroke="#c4122a" strokeWidth="5" />
          <path d="M116 244c-26 14-42 44-46 74l36 16c12-18 20-34 24-50z" fill={GREEN} />
          <path d="M70 318l36 16-5 11-36-16z" fill={GOLD} />
          <ellipse cx="80" cy="340" rx="14" ry="11" fill={WOOL} />
        </g>

        {/* Tay cầm bút lông */}
        <g className="goat-arm">
          <g transform="rotate(14 272 226)">
            <path d="M272 262v-72" stroke="var(--ink)" strokeWidth="11" />
            <path d="M272 262v-72" stroke="#c4122a" strokeWidth="5" />
            <path d="M263 190c0-14 5-22 9-32 4 10 9 18 9 32z" fill="#2b1a14" />
          </g>
          <path d="M202 244c14 22 24 32 38 36l32-26-16-26c-10-2-22-2-36-2z" fill={GREEN} />
          <path d="M240 280l32-26 8 9-32 27z" fill={GOLD} transform="rotate(-6 258 270)" />
          <ellipse cx="270" cy="246" rx="14" ry="12" fill={WOOL} />
        </g>

        {/* Cổ áo */}
        <path d="M128 226q32 22 64 0l4 20q-36 24-72 0z" fill={DEEP} />
        <path d="M130 226q30 18 60 0" fill="none" stroke={WOOL} strokeWidth="5" />

        <g className="goat-head">
          {/* Sừng */}
          <g fill={HORN}>
            <path d="M114 72C92 60 78 34 44 34 26 36 20 56 34 66c6-10 18-8 26 2 10 14 22 26 40 28z" />
            <path d="M206 72c22-12 36-38 70-38 18 2 24 22 10 32-6-10-18-8-26 2-10 14-22 26-40 28z" />
            <path d="M58 40l-6 16M78 50l-10 17M97 65l-13 16M262 40l6 16M242 50l10 17M223 65l13 16" fill="none" strokeWidth="3" />
          </g>

          {/* Tai */}
          <g className="goat-ear-l">
            <path d="M96 126C66 112 38 122 22 146c22 14 54 12 78 2z" fill={WOOL} />
            <path d="M84 133c-16-5-30-2-42 10 14 6 28 4 42-1z" fill="#ffb3c0" stroke="none" />
          </g>
          <g className="goat-ear-r">
            <path d="M224 126c30-14 58-4 74 20-22 14-54 12-78 2z" fill={WOOL} />
            <path d="M236 133c16-5 30-2 42 10-14 6-28 4-42-1z" fill="#ffb3c0" stroke="none" />
          </g>

          {/* Râu */}
          <path className="goat-beard" d="M138 214c0 18 8 32 22 48 14-16 22-30 22-48z" fill={WOOL} />

          {/* Mặt */}
          <path d="M160 66c-44 0-70 26-70 66 0 34 16 54 30 72 10 14 24 22 40 22s30-8 40-22c14-18 30-38 30-72 0-40-26-66-70-66z" fill={WOOL} />
          <path d="M160 166c-24 0-38 12-38 28 0 18 18 30 38 30s38-12 38-30c0-16-14-28-38-28z" fill="#ffdcc8" stroke="none" />
          <g fill="#ff9db2" stroke="none">
            <ellipse cx="108" cy="172" rx="11" ry="8" />
            <ellipse cx="212" cy="172" rx="11" ry="8" />
          </g>
          <path d="M148 177q12-8 24 0-4 10-12 11-8-1-12-11z" fill="#c4577a" strokeWidth="3" />
          <path d="M160 188v8" fill="none" strokeWidth="3" />
          <path d="M144 197q16 9 32 0" fill="none" strokeWidth="3" />
          <g className="goat-mouth" ref={mouthRef}>
            <path d="M145 197q15 7 30 0c0 14-6 22-15 22s-15-8-15-22z" fill="#8c1024" strokeWidth="3" />
            <path d="M152 212q8-6 16 0-3 6-8 6t-8-6z" fill="#ff8fa6" stroke="none" />
          </g>

          {/* Khăn đóng */}
          <path d="M96 104C92 62 122 40 160 40s68 22 64 64c-18-16-40-22-64-22s-46 6-64 22z" fill={DEEP} />
          <path d="M103 82c14-14 34-22 57-22s43 8 57 22M118 60c12-7 26-10 42-10s30 3 42 10" fill="none" stroke="#3f8a59" strokeWidth="3.5" />
          <path d="M160 58l11 12-11 12-11-12z" fill={GOLD} strokeWidth="3" />

          {/* Mắt và kính */}
          <g fill="#ffffff" stroke="none">
            <circle cx="131" cy="137" r="24" />
            <circle cx="189" cy="137" r="24" />
          </g>
          <g className="goat-eyes" stroke="none">
            <ellipse cx="131" cy="137" rx="10" ry="13" fill="#2b1a14" />
            <ellipse cx="189" cy="137" rx="10" ry="13" fill="#2b1a14" />
            <circle cx="135" cy="131" r="4" fill="#fff" />
            <circle cx="193" cy="131" r="4" fill="#fff" />
          </g>
          <g fill="none" strokeWidth="5">
            <circle cx="131" cy="137" r="24" />
            <circle cx="189" cy="137" r="24" />
            <path d="M155 134q5-5 10 0M107 132l-12-5M213 132l12-5" />
          </g>
        </g>
      </g>
    </svg>
  )
}
