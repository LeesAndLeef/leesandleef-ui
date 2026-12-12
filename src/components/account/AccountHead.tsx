import { Link } from 'react-router-dom'
import { CLUB_ROUTE, HOME_ROUTE } from '../../routes'
import type { Account } from '../../types'
import { Breadcrumb } from '../ui/Breadcrumb'
import { AccountStat } from './AccountStat'
import styles from './AccountHead.module.css'

export function AccountHead({
  account,
  orderCount,
}: {
  account: Pick<Account, 'firstName' | 'email' | 'address'>
  orderCount?: number
}) {
  return (
    <section className={`gridbg ${styles.root}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.greeting}>
          <Breadcrumb items={[{ label: 'Home', to: HOME_ROUTE }, { label: 'Account' }]} />
          <h1 className={`disp ${styles.title}`}>
            Hello, {account.firstName}
            <span className="accent">.</span>
          </h1>
          <span className={`mono ${styles.email}`}>{account.email}</span>
        </div>
        <dl className={styles.stats}>
          <AccountStat label="Orders">
            <span className={`disp ${styles.count}`}>{orderCount ?? '–'}</span>
          </AccountStat>
          <AccountStat label="Address">{account.address ? 'On file' : 'Not added'}</AccountStat>
          <AccountStat label="Club">
            <Link to={CLUB_ROUTE}>See the plans →</Link>
          </AccountStat>
        </dl>
      </div>
    </section>
  )
}
