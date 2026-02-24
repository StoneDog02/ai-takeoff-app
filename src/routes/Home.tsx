import { useState } from 'react'
import { Header, Footer, PageContainer } from '@/components/layout'
import { PlanUploader, MaterialsTable, CostSummary } from '@/components/features'
import { Button, Card, Spinner } from '@/components/ui'
import { useUpload } from '@/hooks'

export function Home() {
  const { state, result, error, upload, reset } = useUpload()
  const [showSpinner, setShowSpinner] = useState(false)

  const handleFileSelect = async (file: File) => {
    setShowSpinner(true)
    await upload(file)
    setShowSpinner(false)
  }

  const isBusy = state === 'uploading' || state === 'processing' || showSpinner

  return (
    <>
      <Header />
      <PageContainer>
        {/* Hero section – centered */}
        <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1
              className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Upload your build plan
            </h1>
            <p className="text-lg text-slate-600">
              Get an AI-generated materials list with national average cost
              estimates.
            </p>
          </div>
        </section>

        {/* Upload section – centered card */}
        {!result ? (
          <section className="w-full flex-1 px-4 pb-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <PlanUploader
                onFileSelect={handleFileSelect}
                isBusy={isBusy}
                error={error}
                onReset={reset}
                disabled={isBusy}
              />
              <div className="mt-6 flex flex-col items-center gap-2">
                <p className="text-sm text-slate-500">or</p>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={isBusy}
                  onClick={async () => {
                    setShowSpinner(true)
                    try {
                      const res = await fetch('/sample-plan.pdf')
                      const blob = await res.blob()
                      const file = new File([blob], 'sample-plan.pdf', {
                        type: 'application/pdf',
                      })
                      await upload(file)
                    } finally {
                      setShowSpinner(false)
                    }
                  }}
                >
                  Try with sample plan
                </Button>
              </div>
              {isBusy && (
                <div
                  className="mt-8 flex flex-col items-center gap-4"
                  role="status"
                  aria-live="polite"
                  aria-label="Analyzing your plan"
                >
                  <Spinner size="lg" />
                  <p className="text-sm text-slate-500">
                    Analyzing your plan…
                  </p>
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Results section – centered content */
          <section className="w-full flex-1 px-4 pb-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <h2
                  className="text-2xl font-semibold tracking-tight text-slate-900"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Takeoff results
                </h2>
                <Button variant="secondary" size="sm" onClick={reset}>
                  New plan
                </Button>
              </div>
              <div className="space-y-6">
                <CostSummary grandTotal={result.grandTotal} />
                <Card padding="lg">
                  <MaterialsTable materials={result.materials} />
                </Card>
              </div>
            </div>
          </section>
        )}
      </PageContainer>
      <Footer />
    </>
  )
}
