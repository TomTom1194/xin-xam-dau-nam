import { shuffle } from './rules'

// Các chữ dễ nhầm với nhau: cùng gốc, khác dấu
const FAMILIES = ['AÁÀẢÃẠ', 'ĂẮẰẲẴẶ', 'ÂẤẦẨẪẬ', 'EÉÈẺẼẸ', 'ÊẾỀỂỄỆ', 'IÍÌỈĨỊ', 'OÓÒỎÕỌ', 'ÔỐỒỔỖỘ', 'ƠỚỜỞỠỢ', 'UÚÙỦŨỤ', 'ƯỨỪỬỮỰ', 'YÝỲỶỸỴ']
const CONSONANTS = 'BCDĐGHKLMNPQRSTVX'
const VOWELS = FAMILIES.join('')

const pick = (list) => list[Math.floor(Math.random() * list.length)]

// Khay chữ cho câu đố: chữ của đáp án, chữ dễ nhầm với đáp án, rồi chữ ngẫu nhiên cho đủ số ô
export function letterTiles(letters, decoys, count) {
  const tiles = [...letters, ...decoys]
  for (const letter of letters) {
    const family = FAMILIES.find((f) => f.includes(letter.toUpperCase()))
    if (family && tiles.length < count) tiles.push(pick(family.replace(letter.toUpperCase(), '')))
  }
  while (tiles.length < count) tiles.push(pick(Math.random() < 0.55 ? CONSONANTS : VOWELS))
  return shuffle(tiles)
}

// Khay tiếng cho thành ngữ: trộn thêm tiếng lấy từ các thành ngữ khác
export function wordTiles(words, decoys, others, count) {
  const tiles = [...words, ...decoys]
  const seen = new Set(tiles.map((w) => w.toLowerCase()))
  for (const word of shuffle(others.flatMap((o) => [...o.answer.split(' '), ...o.decoys]))) {
    if (tiles.length >= count) break
    if (seen.has(word.toLowerCase())) continue
    seen.add(word.toLowerCase())
    tiles.push(word)
  }
  return shuffle(tiles)
}
