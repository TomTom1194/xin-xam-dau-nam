import './Slip.css'

// Tờ giấy điều: dùng cho câu đố, đáp án và thông báo
export default function Slip({ label, seal, children }) {
  return (
    <article className="slip">
      <div className="slip-inner">
        <p className={`slip-no ${seal ? 'beside-seal' : ''}`}>{label}</p>
        {seal && <span className="seal">{seal}</span>}
        {children}
      </div>
    </article>
  )
}
