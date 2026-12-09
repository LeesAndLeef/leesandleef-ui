import { PASSWORD_RULES } from './constants'
import styles from './PasswordChecklist.module.css'

export function PasswordChecklist({ password, attempted, id }: { password: string; attempted: boolean; id?: string }) {
  return (
    <ul id={id} className={styles.root} aria-label="Password rules">
      {PASSWORD_RULES.map((rule) => {
        const met = password !== '' && rule.pattern.test(password)
        const tone = met ? styles.met : attempted ? styles.missing : undefined
        return (
          <li key={rule.label} className={`mono ${tone ?? ''}`}>
            <span aria-hidden="true">{met ? '■' : '□'}</span>
            {rule.label}
            <span className="sr-only">{met ? ', done' : ', still needed'}</span>
          </li>
        )
      })}
    </ul>
  )
}
