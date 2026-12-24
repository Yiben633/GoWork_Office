import { describe, expect, it } from 'vitest'
import { configurationMessage } from '../../src/services/config'

describe('cấu hình môi trường', () => {
  it('cho phép P00 chạy không có backend', () => {
    expect(configurationMessage({ VITE_BACKEND_MODE: 'none' })).toBeNull()
  })

  it('báo thiếu cấu hình mà không lộ giá trị', () => {
    const message = configurationMessage({ VITE_BACKEND_MODE: 'supabase' })
    expect(message).toContain('Thiếu cấu hình Supabase')
    expect(message).not.toContain('undefined')
  })

  it('từ chối URL sai', () => {
    expect(configurationMessage({ VITE_BACKEND_MODE: 'supabase', VITE_SUPABASE_URL: 'bad', VITE_SUPABASE_ANON_KEY: 'test' })).toContain('không phải URL')
  })
})
