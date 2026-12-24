import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { configurationMessage, type RuntimeEnv } from '../services/config'
import { OfficeView } from '../game/scene/OfficeView'

export function App({ env = import.meta.env }: { env?: RuntimeEnv }) {
  const warning = configurationMessage(env)
  const isOffice = useLocation().pathname === '/'

  return (
    <div className="page">
      <header className="topbar">
        <Link className="brand" to="/">GoWork Office</Link>
        <span>Làm việc đi!</span>
      </header>
      <main className={isOffice ? 'main-office' : undefined}>
        {warning && <p role="alert" className="warning">{warning}</p>}
        <Routes>
          <Route path="/" element={<OfficeView />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>P01 · Bản xem trước không gian 3D · Chưa có gameplay hoặc tài khoản đăng nhập</footer>
    </div>
  )
}

function About() {
  return <section className="panel">
    <h1>Giới thiệu</h1>
    <p>Đây là bản xem trước văn phòng 3D của P01. Nhân vật và hoạt ảnh thuộc phase tiếp theo.</p>
    <Link to="/">Về trang chủ</Link>
  </section>
}

function NotFound() {
  return <section className="panel" role="status">
    <h1>Không tìm thấy trang</h1>
    <p>Đường dẫn này không tồn tại.</p>
    <Link to="/">Về trang chủ</Link>
  </section>
}
