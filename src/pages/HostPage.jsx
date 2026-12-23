import { useGame } from '../game/context'
import './HostPage.css'

// Đáp án dành riêng cho người dẫn game. Trang này không có trong thanh điều hướng.
export default function HostPage() {
  const { riddles, idioms } = useGame()
  return (
    <section className="host container-xl">
      <h1>Đáp án cho người dẫn game</h1>
      <p>Mở trang này trên điện thoại của bạn, đừng mở trên màn hình đang chiếu. Dò theo số câu hiện trên tờ giấy.</p>
      <div className="row g-4 g-lg-5">
        <AnswerList title="Câu đố" items={riddles} />
        <AnswerList title="Take risk" items={idioms} />
      </div>
    </section>
  )
}

function AnswerList({ title, items }) {
  return (
    <div className="col-lg-6">
      <h2>{title}</h2>
      <ul className="host-list">
        {items.map((x) => (
          <li key={x.number}>
            <span className="host-no">{x.number}</span>
            <div>
              <h3>{x.answer}</h3>
              {x.clue.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
