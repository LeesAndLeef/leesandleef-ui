import type { PhoneCountryOptionProps } from './types'
import styles from './PhoneCountryOption.module.css'

export function PhoneCountryOption({ id, country, active, selected, onChoose, onHover }: PhoneCountryOptionProps) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={selected}
      className={active ? `${styles.root} ${styles.active}` : styles.root}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onChoose}
      onPointerMove={onHover}
    >
      <span aria-hidden="true">{country.flag}</span>
      <span className={styles.name}>{country.name}</span>
      <span className={`num ${styles.code}`}>+{country.dialCode}</span>
    </li>
  )
}
