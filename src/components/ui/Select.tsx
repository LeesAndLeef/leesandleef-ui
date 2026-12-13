import type { ComponentProps } from 'react'
import { ChevronIcon } from './ChevronIcon'
import styles from './Select.module.css'

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return (
    <span className={styles.root}>
      <select className={`input ${styles.select} ${className ?? ''}`} {...props} />
      <ChevronIcon className={styles.icon} />
    </span>
  )
}
