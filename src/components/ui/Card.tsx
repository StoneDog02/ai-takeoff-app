import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({
  padding = 'md',
  className = '',
  children,
  ...rest
}: CardProps) {
  const paddingClass = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  }[padding]

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-sm ${paddingClass} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
