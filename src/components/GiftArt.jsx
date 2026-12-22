const R = '#d3202c'
const Y = '#ffc72c'
const G = '#2f7d4a'
const P = '#f58ea3'
const W = '#fff6dc'

const ART = {
  headphones: (
    <>
      <path d="M18 60V46a30 30 0 0 1 60 0v14" fill="none" strokeWidth="10" />
      <path d="M18 60V46a30 30 0 0 1 60 0v14" fill="none" stroke={R} strokeWidth="4" />
      <rect x="10" y="52" width="19" height="30" rx="8" fill={R} />
      <rect x="67" y="52" width="19" height="30" rx="8" fill={R} />
    </>
  ),
  voucher: (
    <>
      <path d="M8 28h80v13a7 7 0 0 0 0 14v13H8V55a7 7 0 0 0 0-14z" fill={Y} />
      <path d="M62 30v36" strokeDasharray="4 4" />
      <path d="M22 60l24-24" stroke={R} strokeWidth="5" />
      <circle cx="25" cy="40" r="5" fill={R} stroke="none" />
      <circle cx="44" cy="57" r="5" fill={R} stroke="none" />
    </>
  ),
  sweets: (
    <>
      <path d="M48 12l32 18v36L48 84 16 66V30z" fill={R} />
      <path d="M48 20l25 14v28L48 76 23 62V34z" fill={W} />
      <path d="M48 48V20M48 48l25-14M48 48l25 14M48 48v28M48 48L23 62M48 48L23 34" />
      <g stroke="none">
        <circle cx="59" cy="33" r="5" fill={P} />
        <circle cx="67" cy="48" r="5" fill={G} />
        <circle cx="59" cy="63" r="5" fill={Y} />
        <circle cx="37" cy="63" r="5" fill={P} />
        <circle cx="29" cy="48" r="5" fill={Y} />
        <circle cx="37" cy="33" r="5" fill={G} />
      </g>
    </>
  ),
  banhchung: (
    <>
      <rect x="16" y="16" width="64" height="64" rx="5" fill={G} />
      <path d="M16 30l14-14M16 80l64-64M66 80l14-14" stroke="#1d5a33" strokeWidth="2.5" />
      <path d="M38 16v64M58 16v64M16 38h64M16 58h64" stroke={W} strokeWidth="4" />
      <rect x="37" y="37" width="22" height="22" fill={R} />
    </>
  ),
  bottle: (
    <>
      <rect x="35" y="8" width="26" height="17" rx="4" fill={Y} />
      <path d="M31 25h34l3 8v48a7 7 0 0 1-7 7H35a7 7 0 0 1-7-7V33z" fill={R} />
      <path d="M28 46h40v20H28z" fill={W} />
      <circle cx="48" cy="56" r="5" fill={P} />
    </>
  ),
  tea: (
    <>
      <path d="M22 26h52v60H22z" fill={G} />
      <ellipse cx="48" cy="26" rx="26" ry="9" fill={Y} />
      <path d="M31 53c9 0 15 6 17 16-10 0-17-6-17-16zM65 53c-9 0-15 6-17 16 10 0 17-6 17-16z" fill={W} />
      <path d="M48 44c8 7 8 17 0 25-8-8-8-18 0-25z" fill={P} />
    </>
  ),
  envelope: (
    <>
      <rect x="24" y="10" width="48" height="76" rx="4" fill={R} />
      <path d="M24 14c6 22 42 22 48 0" fill="#a50e1a" />
      <circle cx="48" cy="52" r="13" fill={Y} />
      <path d="M48 44l8 8-8 8-8-8z" fill={R} stroke="none" />
    </>
  ),
}

// Trong gifts.json: "art" là tên hình có sẵn ở trên, hoặc dùng "image": "images/ten-anh.jpg"
export default function GiftArt({ gift, size = 96 }) {
  if (gift.image) {
    const src = `${import.meta.env.BASE_URL}${gift.image}`
    return <img className="gift-art" src={src} alt="" width={size} height={size} />
  }
  return (
    <svg
      className="gift-art" viewBox="0 0 96 96" width={size} height={size} aria-hidden="true"
      stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"
    >
      {ART[gift.art] ?? ART.envelope}
    </svg>
  )
}
