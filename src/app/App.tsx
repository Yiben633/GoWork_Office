import { Link, Route, Routes } from 'react-router-dom'
import { configurationMessage, type RuntimeEnv } from '../services/config'

export function App({ env = import.meta.env }: { env?: RuntimeEnv }) {
  const warning = configurationMessage(env)

  return (
    <div className="page">
      <header className="topbar">
        <Link className="brand" to="/">GoWork Office</Link>
        <span>Làm việc đi!</span>
      </header>
      <main>
        {warning && <p role="alert" className="warning">{warning}</p>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>Nền tảng P00 · Chưa có gameplay hoặc tài khoản đăng nhập</footer>
    </div>
  )
}

function Home() {
  return <section className="panel">
    <p className="eyebrow">Nền tảng dự án</p>
    <h1>GoWork Office – Làm việc đi!</h1>
    <p>Không gian làm việc 3D đang được chuẩn bị theo từng phase.</p>
    <Link to="/gioi-thieu">Xem giới thiệu</Link>
  </section>
}

function About() {
  return <section className="panel">
    <h1>Giới thiệu</h1>
    <p>Đây là giao diện nền của P00. Văn phòng 3D sẽ được xây dựng ở P01.</p>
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
