import { Link, useSearchParams } from 'react-router-dom'
import { AccountSignedIn } from '../../components/account/AccountSignedIn'
import { AuthPanel } from '../../components/account/AuthPanel'
import {
  AUTH_ERROR_PARAM,
  GOOGLE_AUTH_ERROR,
  GOOGLE_SIGN_IN_ERROR,
  LOGIN_PERKS,
} from '../../components/account/constants'
import { GoogleSignIn } from '../../components/account/GoogleSignIn'
import { LoginForm } from '../../components/account/LoginForm'
import { useAccount } from '../../hooks/account/useAccount'
import { useReturnAfterLogin } from '../../hooks/useReturnAfterLogin'
import { SIGNUP_ROUTE } from '../../routes'

export default function LoginPage() {
  const account = useAccount().data
  const returnAfterLogin = useReturnAfterLogin()
  const [searchParams] = useSearchParams()
  const googleFailed = searchParams.get(AUTH_ERROR_PARAM) === GOOGLE_AUTH_ERROR

  return (
    <AuthPanel
      eyebrow="Your account"
      title="Welcome back"
      lede="Log in to check out, see your orders and keep your delivery address on file."
      perks={LOGIN_PERKS}
      formTitle="Log in"
      decor="login"
      footer={
        <>
          New here? <Link to={SIGNUP_ROUTE}>Create an account →</Link>
        </>
      }
      footerNote="No account needed to browse. You’ll need one to check out."
    >
      {account ? (
        <AccountSignedIn email={account.email} />
      ) : (
        <LoginForm
          onLoggedIn={returnAfterLogin}
          alternative={
            <GoogleSignIn label="Log in with Google" error={googleFailed ? GOOGLE_SIGN_IN_ERROR : undefined} />
          }
        />
      )}
    </AuthPanel>
  )
}
