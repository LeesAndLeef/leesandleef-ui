import type { ComponentProps } from 'react'
import styles from './FieldGrid.module.css'

export function FieldGrid({
  density = 'regular',
  className,
  ...props
}: ComponentProps<'div'> & { density?: 'regular' | 'compact' }) {
  const classes = [styles.fieldGrid, styles[density], className].filter(Boolean).join(' ')
  return <div className={classes} {...props} />
}
