import { Link } from 'react-router-dom'
import { AccountSignedIn } from '../../components/account/AccountSignedIn'
import { AuthPanel } from '../../components/account/AuthPanel'
import { SIGNUP_PERKS } from '../../components/account/constants'
import { GoogleSignIn } from '../../components/account/GoogleSignIn'
import { SignupForm } from '../../components/account/SignupForm'
import { useAccount } from '../../hooks/account/useAccount'
import { useReturnAfterLogin } from '../../hooks/useReturnAfterLogin'
import { LOGIN_ROUTE } from '../../routes'

export default function SignupPage() {
  const account = useAccount().data
  const returnAfterLogin = useReturnAfterLogin()

  return (
    <AuthPanel
      eyebrow="New here"
      title="Join the cellar"
      lede="One account for orders, delivery and the Club. It takes a minute."
      perks={SIGNUP_PERKS}
      note="Wine orders need an adult (18+): we ask at checkout, and the courier checks ID. Olive oil doesn’t."
      formTitle="Create an account"
      decor="signup"
      footer={
        <>
          Already have an account? <Link to={LOGIN_ROUTE}>Log in →</Link>
        </>
      }
    >
      {account ? (
        <AccountSignedIn email={account.email} />
      ) : (
        <SignupForm onSignedUp={returnAfterLogin} alternative={<GoogleSignIn label="Sign up with Google" />} />
      )}
    </AuthPanel>
  )
}
