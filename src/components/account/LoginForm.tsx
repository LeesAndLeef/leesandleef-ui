import { zodResolver } from '@hookform/resolvers/zod'
import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { FORM_MODE } from '../../constants'
import { useLogin } from '../../hooks/auth/useLogin'
import { useHumanCheck } from '../../hooks/useHumanCheck'
import { setApiErrors } from '../../lib/forms'
import { FieldGrid } from '../ui/FieldGrid'
import { FormError } from '../ui/FormError'
import { FormStack } from '../ui/FormStack'
import { HumanCheck } from '../ui/HumanCheck'
import { PasswordField } from '../ui/PasswordField'
import { TextField } from '../ui/TextField'
import { LOGIN_FIELDS, LOGIN_SCHEMA } from './constants'
import type { LoginValues } from './types'

export function LoginForm({ onLoggedIn, alternative }: { onLoggedIn: () => void; alternative?: ReactNode }) {
  const { mutate: login, isPending } = useLogin(onLoggedIn)
  const {
    container: humanCheckRef,
    passed: isHuman,
    failed: humanCheckFailed,
    retry: retryHumanCheck,
    takeToken,
  } = useHumanCheck()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    mode: FORM_MODE,
    resolver: zodResolver(LOGIN_SCHEMA),
    defaultValues: { email: '', password: '' },
  })

  const submit = handleSubmit((values) =>
    login(
      { ...values, turnstileToken: takeToken() },
      { onError: (error) => setApiErrors(error, setError, LOGIN_FIELDS) },
    ),
  )

  return (
    <FormStack onSubmit={submit} aria-label="Log in">
      <FormError message={errors.root?.server?.message} />
      <FieldGrid density="compact">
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
          autoComplete="current-password"
          error={errors.password?.message}
          wide
          {...register('password')}
        />
      </FieldGrid>
      <HumanCheck ref={humanCheckRef} failed={humanCheckFailed} onRetry={retryHumanCheck} />
      <button type="submit" className="btn btn-primary btn-lg" disabled={isPending || !isHuman}>
        {isPending ? 'Logging in…' : 'Log in'}
      </button>
      {alternative}
    </FormStack>
  )
}
