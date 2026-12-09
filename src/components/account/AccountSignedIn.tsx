import { Link } from 'react-router-dom'
import { ACCOUNT_ROUTE } from '../../routes'
import type { Account } from '../../types'

export function AccountSignedIn({ email }: Pick<Account, 'email'>) {
  return (
    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>
      You’re logged in as <strong>{email}</strong>. <Link to={ACCOUNT_ROUTE}>Go to your account →</Link>
    </p>
  )
}
