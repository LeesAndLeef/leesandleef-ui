import type { Ref } from 'react'
import { TURNSTILE_SITE_KEY } from '../../constants'
import { HUMAN_CHECK_LOAD_ERROR } from './constants'
import { FormError } from './FormError'
import styles from './HumanCheck.module.css'

export function HumanCheck({
  ref,
  failed,
  onRetry,
}: {
  ref: Ref<HTMLDivElement>
  failed: boolean
  onRetry: () => void
}) {
  if (!TURNSTILE_SITE_KEY) return null

  return (
    <div className={styles.root}>
      <div ref={ref} />
      {failed && (
        <>
          <FormError message={HUMAN_CHECK_LOAD_ERROR} />
          <button type="button" className={`link-btn ${styles.retry}`} onClick={onRetry}>
            Try again
          </button>
        </>
      )}
    </div>
  )
}
