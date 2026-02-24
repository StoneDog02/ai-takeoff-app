import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
  className?: string
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <main
      className={`flex min-h-[calc(100vh-4rem)] flex-1 flex-col ${className}`}
    >
      {children}
    </main>
  )
}
