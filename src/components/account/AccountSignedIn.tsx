import { Link } from 'react-router-dom'
import { ACCOUNT_ROUTE } from '../../routes'
import type { Account } from '../../types'
import styles from './AccountSignedIn.module.css'

export function AccountSignedIn({ email }: Pick<Account, 'email'>) {
  return (
    <p className={styles.root}>
      You’re logged in as <strong>{email}</strong>. <Link to={ACCOUNT_ROUTE}>Go to your account →</Link>
    </p>
  )
}
