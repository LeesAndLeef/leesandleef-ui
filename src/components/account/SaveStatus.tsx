import type { SaveState } from '../../types'
import { SAVE_STATUS_LABELS } from './constants'
import styles from './SaveStatus.module.css'

export function SaveStatus({ state }: { state: SaveState }) {
  return (
    <span role="status" className={`mono ${styles.root} ${styles[state]}`}>
      {SAVE_STATUS_LABELS[state]}
    </span>
  )
}
