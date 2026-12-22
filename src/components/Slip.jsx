import './Slip.css'

export default function Slip({ fortune }) {
  const readings = [
    ['Công việc', fortune.work],
    ['Tài lộc', fortune.money],
    ['Sức khỏe', fortune.health],
    ['Gia đạo', fortune.home],
  ]
  return (
    <article className="slip">
      <div className="slip-inner">
        <header className="slip-head">
          <p className="slip-no">Quẻ số {fortune.number}</p>
          <h1>{fortune.name}</h1>
          <span className="seal">{fortune.grade}</span>
        </header>
        <p className="verse">
          {fortune.verse.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <dl className="row readings">
          {readings.map(([k, v]) => (
            <div className="col-sm-6" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
