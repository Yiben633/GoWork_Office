import { Component, useEffect, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Link } from 'react-router-dom'
import { OfficeScene } from './OfficeScene'
import { cameraViews, getCameraView } from './layout'

function supportsWebGL(): boolean {
  if (typeof window === 'undefined' || !window.WebGLRenderingContext) return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<{ children: ReactNode; onRetry: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error) { console.error('Không thể khởi tạo scene 3D:', error) }
  render() {
    if (this.state.failed) return <SceneFallback title="Không thể tải văn phòng 3D" onRetry={this.props.onRetry} />
    return this.props.children
  }
}

function SceneFallback({ title, onRetry }: { title: string; onRetry: () => void }) {
  return <div className="scene-fallback" role="alert">
    <h2>{title}</h2>
    <p>Kiểm tra hỗ trợ WebGL hoặc tải lại scene để thử lại.</p>
    <button type="button" onClick={onRetry}>Thử lại scene</button>
  </div>
}

export function OfficeView() {
  const [viewId, setViewId] = useState('overview')
  const [status, setStatus] = useState<'loading' | 'ready' | 'lost' | 'unavailable'>(() => supportsWebGL() ? 'loading' : 'unavailable')
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null)
  const [attempt, setAttempt] = useState(0)
  const view = getCameraView(viewId)

  useEffect(() => {
    if (!canvasElement) return
    const handleLost = (event: Event) => {
      event.preventDefault()
      setStatus('lost')
      setCanvasElement(null)
    }
    canvasElement.addEventListener('webglcontextlost', handleLost)
    return () => canvasElement.removeEventListener('webglcontextlost', handleLost)
  }, [canvasElement])

  const retry = () => {
    setCanvasElement(null)
    setStatus(supportsWebGL() ? 'loading' : 'unavailable')
    setAttempt(value => value + 1)
  }

  return <section className="office-page" aria-label="Văn phòng 3D">
    <div className="office-stage" data-scene-status={status}>
      {status === 'unavailable' && <SceneFallback title="Thiết bị chưa hỗ trợ WebGL" onRetry={retry} />}
      {status === 'lost' && <SceneFallback title="Kết nối đồ họa bị gián đoạn" onRetry={retry} />}
      {(status === 'loading' || status === 'ready') && <SceneErrorBoundary key={attempt} onRetry={retry}>
        <div className="canvas-host"><Canvas
          shadows
          frameloop="demand"
          dpr={[1, 1.5]}
          camera={{ position: [14, 22, 16], fov: 45, near: 0.1, far: 100 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => { setCanvasElement(gl.domElement); setStatus('ready') }}
        >
          <OfficeScene view={view} />
        </Canvas></div>
      </SceneErrorBoundary>}
      {status === 'loading' && <p className="scene-loading" role="status">Đang tải văn phòng 3D…</p>}
      <div className="office-hud">
        <div className="hud-intro">
          <span className="hud-kicker">GOWORK OFFICE · P01</span>
          <h1>GoWork Office – Làm việc đi!</h1>
          <p>Không gian văn phòng 3D · Bản xem trước không có nhân vật</p>
          <Link to="/gioi-thieu">Xem giới thiệu</Link>
        </div>
        <div className="hud-controls">
          <label htmlFor="office-view">Góc quan sát</label>
          <select id="office-view" value={viewId} onChange={event => setViewId(event.target.value)}>
            {cameraViews.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
          <span aria-live="polite">Vị trí: {view.label}</span>
          <small>Kéo để xoay · Cuộn để thu phóng</small>
        </div>
      </div>
    </div>
    <p className="scene-note">Mô hình hình khối tự dựng để kiểm tra bố cục P01. Chưa có avatar, di chuyển hoặc tương tác với đồ vật.</p>
  </section>
}
