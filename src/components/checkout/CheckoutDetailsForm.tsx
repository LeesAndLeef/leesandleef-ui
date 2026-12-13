import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { FORM_MODE } from '../../constants'
import { CheckField } from '../ui/CheckField'
import { FieldGrid } from '../ui/FieldGrid'
import { PhoneField } from '../ui/PhoneField'
import { TextField } from '../ui/TextField'
import { CheckoutForm } from './CheckoutForm'
import { ADULT_CHECKOUT_DETAILS_SCHEMA, CHECKOUT_DETAILS_SCHEMA } from './constants'
import type { CheckoutDetails } from './types'
import styles from './CheckoutDetailsForm.module.css'

export function CheckoutDetailsForm({
  details,
  needsAge,
  onContinue,
}: {
  details: CheckoutDetails
  needsAge: boolean
  onContinue: (details: CheckoutDetails) => void
}) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutDetails>({
    mode: FORM_MODE,
    resolver: zodResolver(needsAge ? ADULT_CHECKOUT_DETAILS_SCHEMA : CHECKOUT_DETAILS_SCHEMA),
    defaultValues: details,
  })

  return (
    <CheckoutForm noValidate onSubmit={handleSubmit(onContinue)}>
      <FieldGrid>
        <TextField label="First name" autoComplete="given-name" error={errors.first?.message} {...register('first')} />
        <TextField label="Last name" autoComplete="family-name" error={errors.last?.message} {...register('last')} />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneField label="Phone" hint="· for the courier only" error={errors.phone?.message} {...field} />
          )}
        />
      </FieldGrid>
      {needsAge ? (
        <CheckField error={errors.age?.message} {...register('age')}>
          <strong>I confirm I am 18 or older.</strong> The courier will check ID on delivery and can’t leave wine with a
          neighbour.
        </CheckField>
      ) : (
        <span className={`mono ${styles.noAgeCheck}`}>Olive oil only — no age check needed</span>
      )}
      <CheckField {...register('news')}>
        <strong>Send me one email per release.</strong> Optional, unsubscribe any time.
      </CheckField>
      <button type="submit" className="btn btn-primary btn-lg">
        Continue to delivery →
      </button>
    </CheckoutForm>
  )
}
