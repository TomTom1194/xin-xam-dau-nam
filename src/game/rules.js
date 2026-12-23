// Mỗi lần rút, mọi câu đố đều có cơ hội như nhau
export const pickOne = (list) => list[Math.floor(Math.random() * list.length)]

export function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Số phong bao được mở theo chặng của lượt chơi:
// won1: qua câu đố, risk: đang giải thành ngữ, won2: qua cả hai, lost2: take risk thất bại
export function envelopesFor(stage, rules) {
  if (stage === 'won2') return rules.riskEnvelopes
  return stage === 'won1' || stage === 'lost2' ? 1 : 0
}

// quantity: null nghĩa là không giới hạn
export const remaining = (gift, given) =>
  gift.quantity === null ? Infinity : Math.max(0, gift.quantity - (given[gift.id] ?? 0))

// Như bốc một phong bao từ thùng: quà còn càng nhiều thì càng dễ trúng.
// Quà không giới hạn chỉ dùng khi các quà khác đã hết, hoặc khi take risk thất bại (consolation).
export function pickGift(gifts, given, consolation) {
  const endless = gifts.find((g) => g.quantity === null)
  if (consolation && endless) return endless
  const pool = gifts.filter((g) => g.quantity !== null && remaining(g, given) > 0)
  const total = pool.reduce((sum, g) => sum + remaining(g, given), 0)
  if (!total) return endless ?? null
  let ticket = Math.random() * total
  return pool.find((g) => (ticket -= remaining(g, given)) < 0) ?? pool[pool.length - 1]
}
