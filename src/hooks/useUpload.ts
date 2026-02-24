import { useCallback, useState } from 'react'
import { uploadPlan } from '@/services'
import type { TakeoffResult } from '@/types'
import type { UploadState } from '@/types'
import { validatePlanFile } from '@/utils'

interface UseUploadOptions {
  maxFileSizeBytes?: number
}

export function useUpload(options: UseUploadOptions = {}) {
  const [state, setState] = useState<UploadState>('idle')
  const [result, setResult] = useState<TakeoffResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const upload = useCallback(
    async (file: File) => {
      const validation = validatePlanFile(file, options.maxFileSizeBytes)
      if (!validation.valid) {
        setError(validation.error ?? 'Invalid file')
        setState('error')
        return
      }

      setError(null)
      setResult(null)
      setState('uploading')

      try {
        setState('processing')
        const data = await uploadPlan(file)
        setResult(data)
        setState('success')
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Upload failed')
        setState('error')
      }
    },
    [options.maxFileSizeBytes]
  )

  const reset = useCallback(() => {
    setState('idle')
    setResult(null)
    setError(null)
  }, [])

  return { state, result, error, upload, reset }
}
