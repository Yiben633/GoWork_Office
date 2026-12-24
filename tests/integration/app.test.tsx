import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/app/App'

describe('điều hướng nền P00', () => {
  it('hiển thị trang chủ và thông báo cấu hình', () => {
    render(<MemoryRouter initialEntries={['/']}><App env={{ VITE_BACKEND_MODE: 'supabase' }} /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'GoWork Office – Làm việc đi!' })).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Thiếu cấu hình Supabase')
  })

  it('hiển thị 404 và đường về trang chủ', () => {
    render(<MemoryRouter initialEntries={['/sai']}><App env={{ VITE_BACKEND_MODE: 'none' }} /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Về trang chủ' })).toHaveAttribute('href', '/')
  })
})
