import type { ReactNode } from 'react'

export interface CartLayoutProps {
  main: ReactNode
  summary: ReactNode
  compactSummary?: ReactNode
  variant?: 'cart' | 'checkout'
}
