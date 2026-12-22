export default function Stick({ noRef }) {
  return (
    <span className="stick">
      <span className="stick-no" ref={noRef} />
    </span>
  )
}
