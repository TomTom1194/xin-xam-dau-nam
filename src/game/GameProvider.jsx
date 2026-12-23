import { useCallback, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { GameContext } from './context'
import { pickGift, pickOne } from './rules'
import { EMPTY, load, save } from './storage'

const FILES = ['event', 'riddles', 'idioms', 'gifts']
const RULES = { riddleTries: 3, idiomTries: 2, riskEnvelopes: 2, riddleTiles: 36, idiomTiles: 20 } // dùng khi event.json không có "rules"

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

  const drawRiddle = useCallback(() => {
    // Rút lại sau khi thua thì tránh câu vừa bị lộ đáp án
    const others = data.riddles.filter((r) => r.number !== turn.riddle)
    const picked = pickOne(others.length ? others : data.riddles)
    setTurn((t) => ({ ...t, riddle: picked.number }))
    return picked
  }, [data, turn.riddle])

  const takeRisk = useCallback(
    () => setTurn((t) => ({ ...t, stage: 'risk', idiom: pickOne(data.idioms).number })),
    [data],
  )

  const setStage = useCallback((stage) => setTurn((t) => ({ ...t, stage })), [])

  const openGift = useCallback(() => {
    const picked = pickGift(data.gifts, turn.given, turn.stage === 'lost2')
    if (picked) {
      setTurn((t) => ({
        ...t,
        gifts: [...t.gifts, picked.id],
        given: { ...t.given, [picked.id]: (t.given[picked.id] ?? 0) + 1 },
      }))
    }
  }, [data, turn.given, turn.stage])

  // Trả kho quà về số lượng ban đầu và cho mở phong bao lại
  const resetGifts = useCallback(() => setTurn((t) => ({ ...t, gifts: [], given: {} })), [])

  const newTurn = useCallback(() => setTurn((t) => ({ ...EMPTY, given: t.given })), [])

  const value = useMemo(
    () =>
      data && {
        event: data.event,
        rules: { ...RULES, ...data.event.rules },
        gifts: data.gifts,
        riddles: data.riddles,
        idioms: data.idioms,
        given: turn.given,
        stage: turn.stage,
        riddle: data.riddles.find((r) => r.number === turn.riddle) ?? null,
        idiom: data.idioms.find((r) => r.number === turn.idiom) ?? null,
        myGifts: turn.gifts.map((id) => data.gifts.find((g) => g.id === id)).filter(Boolean),
        drawRiddle,
        takeRisk,
        setStage,
        openGift,
        resetGifts,
        newTurn,
      },
    [data, turn, drawRiddle, takeRisk, setStage, openGift, resetGifts, newTurn],
  )

  if (failed) {
    return (
      <p className="load-error" role="alert">
        Không đọc được dữ liệu trò chơi. Kiểm tra các tệp trong thư mục data (event.json,
        riddles.json, idioms.json, gifts.json) rồi tải lại trang.
      </p>
    )
  }
  if (!value) return null
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
