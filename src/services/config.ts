export type RuntimeEnv = Record<string, unknown>

export function configurationMessage(env: RuntimeEnv): string | null {
  const mode = env.VITE_BACKEND_MODE ?? 'none'
  if (mode === 'none') return null
  if (mode !== 'supabase') return 'Cấu hình backend không hợp lệ: VITE_BACKEND_MODE phải là none hoặc supabase.'
  if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) {
    return 'Thiếu cấu hình Supabase. Cần VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY trong môi trường chạy.'
  }
  try {
    const url = new URL(String(env.VITE_SUPABASE_URL))
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('protocol')
  } catch {
    return 'VITE_SUPABASE_URL không phải URL HTTP hợp lệ.'
  }
  return null
}
