// Mỗi lần rút, mọi quẻ đều có cơ hội như nhau
export const pickFortune = (fortunes) => fortunes[Math.floor(Math.random() * fortunes.length)]

// quantity: null nghĩa là không giới hạn
export const remaining = (gift, given) =>
  gift.quantity === null ? Infinity : Math.max(0, gift.quantity - (given[gift.id] ?? 0))

// Như bốc một phong bao từ thùng: quà còn càng nhiều thì càng dễ trúng.
// Quà không giới hạn chỉ dùng khi các quà khác đã hết.
export function pickGift(gifts, given) {
  const pool = gifts.filter((g) => g.quantity !== null && remaining(g, given) > 0)
  const total = pool.reduce((sum, g) => sum + remaining(g, given), 0)
  if (!total) return gifts.find((g) => g.quantity === null) ?? null
  let ticket = Math.random() * total
  return pool.find((g) => (ticket -= remaining(g, given)) < 0) ?? pool[pool.length - 1]
}
