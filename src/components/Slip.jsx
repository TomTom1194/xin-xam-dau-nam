import './Slip.css'

export default function Slip({ fortune, part }) {
  const readings = [
    ['Công việc', fortune.work],
    ['Tài lộc', fortune.money],
    ['Sức khỏe', fortune.health],
    ['Gia đạo', fortune.home],
  ]
  // Tô nền đoạn mà thầy đồ dê đang đọc
  const now = (i) => (part === i ? 'being-read' : '')
  return (
    <article className="slip">
      <div className="slip-inner">
        <header className="slip-head">
          <p className="slip-no">Quẻ số {fortune.number}</p>
          <h1><span className={now(0)}>{fortune.name}</span></h1>
          <span className="seal">{fortune.grade}</span>
        </header>
        <p className="verse">
          {fortune.verse.map((line, i) => (
            <span key={line}><mark className={now(1 + i)}>{line}</mark></span>
          ))}
        </p>
        <dl className="row readings">
          {readings.map(([k, v], i) => (
            <div className="col-sm-6" key={k}>
              <dt>{k}</dt>
              <dd><mark className={now(3 + i)}>{v}</mark></dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
