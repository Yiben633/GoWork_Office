import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { failed: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State { return { failed: true } }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Lỗi giao diện:', error, info.componentStack)
  }

  render() {
    if (this.state.failed) {
      return <main className="error" role="alert">
        <h1>Không thể hiển thị trang</h1>
        <p>Đã xảy ra lỗi giao diện. Hãy tải lại trang để thử lại.</p>
        <button type="button" onClick={() => window.location.reload()}>Tải lại trang</button>
      </main>
    }
    return this.props.children
  }
}
