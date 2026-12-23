import { useEffect } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useGame } from './game/context'
import IntroPage from './pages/IntroPage'
import DrawPage from './pages/DrawPage'
import GiftPage from './pages/GiftPage'
import EndPage from './pages/EndPage'
import HostPage from './pages/HostPage'
import './App.css'

const PAGES = [
  { path: '/', label: 'Giới thiệu', theme: 'son' },
  { path: '/rut-xam', label: 'Rút xăm', theme: 'mai' },
  { path: '/mo-qua', label: 'Mở quà', theme: 'dao' },
  { path: '/ket-thuc', label: 'Kết thúc', theme: 'dem' },
]

export default function App() {
  const { event } = useGame()
  const { pathname } = useLocation()
  const theme = PAGES.find((p) => p.path === pathname)?.theme ?? 'son'

  useEffect(() => {
    document.body.dataset.theme = theme
    window.scrollTo(0, 0)
  }, [theme])

  return (
    <>
      <header className="site-header container-xl">
        <NavLink to="/" className="brand">
          <strong>{event.company}</strong>
          <span>{event.year}</span>
        </NavLink>
        <nav aria-label="Các trang">
          <ul className="nav site-nav">
            {PAGES.map((p) => (
              <li className="nav-item" key={p.path}>
                <NavLink to={p.path} end className="nav-link">
                  {p.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main key={pathname} className="page">
        <Routes>
          <Route path="/rut-xam" element={<DrawPage />} />
          <Route path="/mo-qua" element={<GiftPage />} />
          <Route path="/ket-thuc" element={<EndPage />} />
          <Route path="/nguoi-dan" element={<HostPage />} />
          <Route path="*" element={<IntroPage />} />
        </Routes>
      </main>
    </>
  )
}
