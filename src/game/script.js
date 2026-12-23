// Lời của thầy đồ dê. id trùng với tên bản thu trong public/data/voices.json.
// kind: "do" (câu đố vòng 1) hoặc "tn" (thành ngữ, vòng take risk)
export const clueScript = (kind, item) => ({ id: `${kind}-${item.number}`, parts: item.clue })

// "Tết" và "Táo" là tên riêng nên giữ chữ hoa
const spoken = (answer) => answer.toLowerCase().replace('tết', 'Tết').replace('táo', 'Táo')

export const answerScript = (kind, item) => ({
  id: `${kind}-${item.number}-giai`,
  parts: [`Đáp án là ${spoken(item.answer)}.`, item.wish],
})
