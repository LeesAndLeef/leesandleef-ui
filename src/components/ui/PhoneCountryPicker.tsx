import { useCountryPicker } from '../../hooks/useCountryPicker'
import { usePhoneCountries } from '../../hooks/usePhoneCountries'
import { ChevronIcon } from './ChevronIcon'
import { PhoneCountryOption } from './PhoneCountryOption'
import type { PhoneCountryPickerProps } from './types'
import styles from './PhoneCountryPicker.module.css'

export function PhoneCountryPicker({ country, onSelect }: PhoneCountryPickerProps) {
  const countries = usePhoneCountries()
  const {
    root,
    button,
    listId,
    open,
    placement,
    query,
    results,
    active,
    activeCountry,
    optionId,
    toggle,
    search,
    choose,
    setActive,
    onKeyDown,
  } = useCountryPicker(countries, country, onSelect)
  const current = countries.find((option) => option.code === country)

  return (
    <div ref={root} className={styles.root}>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${current?.name ?? country} +${current?.dialCode ?? ''}`}
        onClick={toggle}
      >
        <span aria-hidden="true">{current?.flag}</span>
        <span className="num">+{current?.dialCode}</span>
        <span className={styles.caret}>
          <ChevronIcon />
        </span>
      </button>
      {open && (
        <div className={`${styles.popover} ${styles[placement]}`}>
          <input
            className={`input ${styles.search}`}
            role="combobox"
            aria-label="Search countries or codes"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeCountry ? optionId(activeCountry.code) : undefined}
            placeholder="Country or code"
            value={query}
            onChange={(event) => search(event.target.value)}
            onKeyDown={onKeyDown}
            autoFocus
          />
          <ul id={listId} role="listbox" aria-label="Countries" className={styles.list}>
            {results.map((option, index) => (
              <PhoneCountryOption
                key={option.code}
                id={optionId(option.code)}
                country={option}
                active={index === active}
                selected={option.code === country}
                onChoose={() => choose(option)}
                onHover={() => setActive(index)}
              />
            ))}
          </ul>
          {results.length === 0 && <p className={styles.empty}>No country matches “{query}”.</p>}
        </div>
      )}
    </div>
  )
}
