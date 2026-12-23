// Lưu lượt chơi và số quà đã phát ngay trên trình duyệt này (không có máy chủ).
const KEY = 'xin-xam-dau-nam'
export const EMPTY = { stage: 'none', riddle: null, idiom: null, gifts: [], given: {} }

export function load() {
  try {
    // Mở trang với ?datlai=1 để trả kho quà về số lượng ban đầu
    const url = new URL(window.location.href)
    if (url.searchParams.has('datlai')) {
      localStorage.removeItem(KEY)
      url.searchParams.delete('datlai')
      window.history.replaceState(null, '', url)
    }
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return EMPTY
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Trình duyệt chặn lưu trữ: trò chơi vẫn chạy, chỉ không nhớ khi tải lại trang
  }
}
