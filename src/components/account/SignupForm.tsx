import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactNode, useId } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { FORM_MODE } from '../../constants'
import { useSignup } from '../../hooks/auth/useSignup'
import { useSubscribeNewsletter } from '../../hooks/newsletter/useSubscribeNewsletter'
import { useHumanCheck } from '../../hooks/useHumanCheck'
import { setApiErrors } from '../../lib/forms'
import { HTTP_STATUS } from '../../services/constants'
import type { Account } from '../../types'
import { CheckField } from '../ui/CheckField'
import { FieldGrid } from '../ui/FieldGrid'
import { FormError } from '../ui/FormError'
import { FormStack } from '../ui/FormStack'
import { HumanCheck } from '../ui/HumanCheck'
import { PasswordField } from '../ui/PasswordField'
import { TextField } from '../ui/TextField'
import { SIGNUP_FIELDS, SIGNUP_SCHEMA } from './constants'
import { PasswordChecklist } from './PasswordChecklist'
import type { SignupValues } from './types'
import styles from './SignupForm.module.css'

export function SignupForm({ onSignedUp, alternative }: { onSignedUp: () => void; alternative?: ReactNode }) {
  const rulesId = useId()
  const { mutate: subscribe } = useSubscribeNewsletter()
  const {
    container: humanCheckRef,
    passed: isHuman,
    failed: humanCheckFailed,
    retry: retryHumanCheck,
    takeToken,
  } = useHumanCheck()
  const {
    register,
    control,
    handleSubmit,
    setError,
    getValues,
    formState: { errors, isSubmitted },
  } = useForm<SignupValues>({
    mode: FORM_MODE,
    resolver: zodResolver(SIGNUP_SCHEMA),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', news: false },
  })
  const password = useWatch({ control, name: 'password' })

  function welcome({ email }: Pick<Account, 'email'>) {
    if (getValues('news')) subscribe({ email })
    onSignedUp()
  }

  const { mutate: signup, isPending } = useSignup(welcome)

  const submit = handleSubmit(({ firstName, lastName, email, password }) =>
    signup(
      { firstName, lastName, email, password, turnstileToken: takeToken() },
      {
        onError: (error) =>
          error.status === HTTP_STATUS.CONFLICT
            ? setError('email', { message: error.message })
            : setApiErrors(error, setError, SIGNUP_FIELDS),
      },
    ),
  )

  return (
    <FormStack onSubmit={submit} aria-label="Create an account">
      <FormError message={errors.root?.server?.message} />
      <FieldGrid density="compact">
        <TextField
          label="First name"
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          wide
          {...register('email')}
        />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          error={errors.password?.message}
          aria-describedby={rulesId}
          wide
          {...register('password')}
        />
      </FieldGrid>
      <PasswordChecklist id={rulesId} password={password} attempted={isSubmitted} />
      <CheckField {...register('news')}>
        <strong>Send me one email per release.</strong> Optional, unsubscribe any time.
      </CheckField>
      <HumanCheck ref={humanCheckRef} failed={humanCheckFailed} onRetry={retryHumanCheck} />
      <button type="submit" className="btn btn-primary btn-lg" disabled={isPending || !isHuman}>
        {isPending ? 'Creating your account…' : 'Create account'}
      </button>
      {alternative}
      <p className={styles.terms}>By creating an account you agree to our terms of sale and privacy policy.</p>
    </FormStack>
  )
}
