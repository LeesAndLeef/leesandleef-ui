import { Link } from 'react-router-dom'
import { HOME_ROUTE, LOGIN_ROUTE } from '../../routes'
import styles from './AccountLoggedOut.module.css'

export function AccountLoggedOut() {
  return (
    <section className="section">
      <div className={`container ${styles.inner}`}>
        <div className={`hatch ${styles.panel}`}>
          <h1 className={`disp ${styles.title}`}>You’re logged out.</h1>
          <p className={styles.text}>
            Your cart stays on this device. Your orders and address are saved for next time.
          </p>
          <div className={styles.actions}>
            <Link to={LOGIN_ROUTE} className="btn btn-paper btn-lg">
              Log in again
            </Link>
            <Link to={HOME_ROUTE} className="btn btn-ghost-light btn-lg">
              Back to the shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
