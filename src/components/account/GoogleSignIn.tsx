import { useAuthProviders } from '../../hooks/auth/useAuthProviders'
import { useGoogleSignInUrl } from '../../hooks/auth/useGoogleSignInUrl'
import { FormError } from '../ui/FormError'
import { GoogleLogo } from './GoogleLogo'
import styles from './GoogleSignIn.module.css'

export function GoogleSignIn({ label, error }: { label: string; error?: string }) {
  const providers = useAuthProviders().data
  const href = useGoogleSignInUrl()
  if (!providers?.google) return null

  return (
    <div className={styles.root}>
      <p className={`mono label-muted ${styles.divider}`}>or</p>
      <FormError message={error} />
      <a href={href} className="btn btn-outline btn-lg">
        <GoogleLogo />
        {label}
      </a>
    </div>
  )
}
