import { useState } from 'react'
import { AccountAddressForm } from '../../components/account/AccountAddressForm'
import { AccountDetailsForm } from '../../components/account/AccountDetailsForm'
import { AccountHead } from '../../components/account/AccountHead'
import { AccountHelp } from '../../components/account/AccountHelp'
import { AccountLoggedOut } from '../../components/account/AccountLoggedOut'
import { AccountLogout } from '../../components/account/AccountLogout'
import { AccountMenu } from '../../components/account/AccountMenu'
import { AccountOrders } from '../../components/account/AccountOrders'
import type { AccountSectionId } from '../../components/account/types'
import { ErrorPage } from '../../components/layout/ErrorPage'
import { FallbackPage } from '../../components/layout/FallbackPage'
import { useRequireAccount } from '../../hooks/account/useRequireAccount'
import { useLogout } from '../../hooks/auth/useLogout'
import { useOrders } from '../../hooks/order/useOrders'
import { useSite } from '../../hooks/site/useSite'
import { accountMenuMeta } from '../../lib/account'
import { shipCountryNames } from '../../lib/site'
import styles from './AccountPage.module.css'

export default function AccountPage() {
  const [section, setSection] = useState<AccountSectionId>('details')
  const [leaving, setLeaving] = useState(false)
  const [loggedOut, setLoggedOut] = useState(false)
  const { data: account, isPending, isError, refetch } = useRequireAccount(!leaving && !loggedOut)
  const orderCount = useOrders(Boolean(account) && !leaving && !loggedOut).data?.length
  const countries = shipCountryNames(useSite())
  const { mutate: logout, isPending: loggingOut } = useLogout(() => setLoggedOut(true))

  if (loggedOut) return <AccountLoggedOut />
  if (isError) return <ErrorPage onRetry={() => refetch()} />
  if (isPending || !account) return <FallbackPage />

  function leave() {
    setLeaving(true)
    logout(undefined, { onError: () => setLeaving(false) })
  }

  return (
    <>
      <AccountHead account={account} orderCount={orderCount} />
      <section className={styles.body}>
        <div className={`container ${styles.inner}`}>
          <aside aria-label="Account menu" className={styles.menu}>
            <AccountMenu current={section} meta={accountMenuMeta(account, orderCount)} onPick={setSection} />
            <AccountHelp />
          </aside>
          <div className={styles.panel}>
            {section === 'details' && <AccountDetailsForm account={account} />}
            {section === 'address' && <AccountAddressForm address={account.address} countries={countries} />}
            {section === 'orders' && <AccountOrders />}
          </div>
        </div>
      </section>
      <AccountLogout email={account.email} pending={loggingOut} onLogout={leave} />
    </>
  )
}
