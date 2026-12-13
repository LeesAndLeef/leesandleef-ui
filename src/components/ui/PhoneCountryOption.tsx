import type { PhoneCountry } from '../../lib/types'
import styles from './PhoneCountryOption.module.css'

export function PhoneCountryOption({
  id,
  country,
  active,
  selected,
  onChoose,
  onHover,
}: {
  id: string
  country: PhoneCountry
  active: boolean
  selected: boolean
  onChoose: () => void
  onHover: () => void
}) {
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
