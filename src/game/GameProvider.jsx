import { useCallback, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { GameContext } from './context'
import { pickFortune, pickGift } from './rules'
import { load, save } from './storage'

const FILES = ['event', 'fortunes', 'gifts']

export default function GameProvider({ children }) {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [turn, setTurn] = useState(load)

  useEffect(() => {
    let alive = true
    Promise.all(FILES.map((f) => axios.get(`${import.meta.env.BASE_URL}data/${f}.json`)))
      .then((res) => {
        // axios trả về chuỗi khi JSON sai cú pháp
        if (res.some((r) => typeof r.data !== 'object')) throw new Error('JSON không hợp lệ')
        if (alive) setData(Object.fromEntries(FILES.map((f, i) => [f, res[i].data])))
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => save(turn), [turn])

  const drawFortune = useCallback(() => {
    const picked = pickFortune(data.fortunes)
    setTurn((t) => ({ ...t, fortune: picked.number }))
    return picked
  }, [data])

  const openGift = useCallback(() => {
    const picked = pickGift(data.gifts, turn.given)
    if (picked) {
      setTurn((t) => ({
        ...t,
        gift: picked.id,
        given: { ...t.given, [picked.id]: (t.given[picked.id] ?? 0) + 1 },
      }))
    }
    return picked
  }, [data, turn.given])

  // Trả kho quà về số lượng ban đầu và cho mở phong bao lại
  const resetGifts = useCallback(() => setTurn((t) => ({ ...t, gift: null, given: {} })), [])

  const newTurn = useCallback(
    () => setTurn((t) => ({ ...t, fortune: null, gift: null })),
    [],
  )

  const value = useMemo(
    () =>
      data && {
        ...data,
        given: turn.given,
        fortune: data.fortunes.find((f) => f.number === turn.fortune) ?? null,
        gift: data.gifts.find((g) => g.id === turn.gift) ?? null,
        drawFortune,
        openGift,
        resetGifts,
        newTurn,
      },
    [data, turn, drawFortune, openGift, resetGifts, newTurn],
  )

  if (failed) {
    return (
      <p className="load-error" role="alert">
        Không đọc được dữ liệu trò chơi. Kiểm tra các tệp trong thư mục data (event.json,
        fortunes.json, gifts.json) rồi tải lại trang.
      </p>
    )
  }
  if (!value) return null
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
