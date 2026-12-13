import type { ComponentProps } from 'react'

export function ChevronIcon(props: ComponentProps<'svg'>) {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      {...props}
    >
      <path d="M1 1.5l5 5 5-5" />
    </svg>
  )
}
