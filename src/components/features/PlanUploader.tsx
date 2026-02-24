import { useCallback, useRef } from 'react'
import { Button, Card } from '@/components/ui'
import { ALLOWED_PLAN_EXTENSIONS } from '@/utils'

function UploadIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="text-teal-600"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  )
}

interface PlanUploaderProps {
  onFileSelect: (file: File) => void
  isBusy?: boolean
  error?: string | null
  onReset?: () => void
  disabled?: boolean
}

export function PlanUploader({
  onFileSelect,
  isBusy = false,
  error = null,
  onReset,
  disabled,
}: PlanUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (files: FileList | null) => {
      if (!files?.length) return
      onFileSelect(files[0])
    },
    [onFileSelect]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFile(e.target.files)
      e.target.value = ''
    },
    [handleFile]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (disabled) return
      handleFile(e.dataTransfer.files)
    },
    [handleFile, disabled]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleReset = useCallback(() => {
    onReset?.()
    if (inputRef.current) inputRef.current.value = ''
  }, [onReset])

  return (
    <Card padding="lg">
      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_PLAN_EXTENSIONS.join(',')}
        onChange={handleChange}
        className="sr-only"
        aria-hidden
      />
      <div
        role="button"
        tabIndex={0}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => !disabled && !isBusy && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled && !isBusy) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-14 transition-colors hover:border-teal-400 hover:bg-teal-50/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Upload build plan"
        aria-busy={isBusy}
      >
        {isBusy ? (
          <p className="text-slate-500">Analyzing your plan…</p>
        ) : (
          <>
            <span aria-hidden>
              <UploadIcon />
            </span>
            <p className="text-center text-lg font-medium text-slate-800">
              Drop your build plan here, or click to browse
            </p>
            <p className="text-sm text-slate-500">
              PDF or image · max 20 MB
            </p>
          </>
        )}
      </div>
      {error && (
        <div className="mt-4 flex items-center justify-between gap-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          <span>{error}</span>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            Try again
          </Button>
        </div>
      )}
    </Card>
  )
}
