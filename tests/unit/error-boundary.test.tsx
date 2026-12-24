import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorBoundary } from '../../src/app/ErrorBoundary'

function Broken(): never { throw new Error('test error') }

describe('error boundary', () => {
  afterEach(() => vi.restoreAllMocks())

  it('đưa ra cách tải lại khi component lỗi', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<ErrorBoundary><Broken /></ErrorBoundary>)
    expect(screen.getByRole('alert')).toHaveTextContent('Không thể hiển thị trang')
    expect(screen.getByRole('button', { name: 'Tải lại trang' })).toBeInTheDocument()
  })
})
