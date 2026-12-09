import type { ComponentProps } from 'react'
import styles from './FormStack.module.css'

export function FormStack({ className, ...props }: ComponentProps<'form'>) {
  return <form noValidate className={className ? `${styles.root} ${className}` : styles.root} {...props} />
}
