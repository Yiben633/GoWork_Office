import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { OfficeView } from '../../src/game/scene/OfficeView'

describe('UI scene P01 khi không có WebGL', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })

  it('báo lỗi rõ và cho thử lại khi WebGL unavailable', () => {
    vi.stubGlobal('WebGLRenderingContext', undefined)
    render(<MemoryRouter><OfficeView /></MemoryRouter>)
    expect(screen.getByRole('alert')).toHaveTextContent('Thiết bị chưa hỗ trợ WebGL')
    expect(screen.getByRole('button', { name: 'Thử lại scene' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Thử lại scene' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Thiết bị chưa hỗ trợ WebGL')
  })

  it('đổi góc quan sát và cập nhật vị trí trên HUD', () => {
    vi.stubGlobal('WebGLRenderingContext', undefined)
    render(<MemoryRouter><OfficeView /></MemoryRouter>)
    fireEvent.change(screen.getByLabelText('Góc quan sát'), { target: { value: 'meeting' } })
    expect(screen.getByText('Vị trí: Phòng họp')).toBeInTheDocument()
  })
})
