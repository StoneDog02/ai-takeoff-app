import type { TakeoffResult } from '@/types'

const API_BASE = '/api'

export async function uploadPlan(file: File): Promise<TakeoffResult> {
  const formData = new FormData()
  formData.append('plan', file)

  const res = await fetch(`${API_BASE}/plans`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }))
    throw new Error(err.message || 'Upload failed')
  }

  return res.json() as Promise<TakeoffResult>
}
