import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DEFAULT_PHONE_COUNTRY, FORM_MODE } from '../../constants'
import { useUpdateAccount } from '../../hooks/account/useUpdateAccount'
import { saveState, setApiErrors } from '../../lib/forms'
import { normalizePhone } from '../../lib/phone'
import type { Account } from '../../types'
import { FieldGrid } from '../ui/FieldGrid'
import { FormError } from '../ui/FormError'
import { FormStack } from '../ui/FormStack'
import { PhoneField } from '../ui/PhoneField'
import { TextField } from '../ui/TextField'
import { AccountPanelHead } from './AccountPanelHead'
import { DETAILS_FIELDS, DETAILS_SCHEMA } from './constants'
import { SaveStatus } from './SaveStatus'
import type { DetailsValues } from './types'
import styles from './AccountDetailsForm.module.css'

export function AccountDetailsForm({
  account,
}: {
  account: Pick<Account, 'firstName' | 'lastName' | 'email' | 'phone'>
}) {
  const { mutate: updateAccount, isPending } = useUpdateAccount()
  const [saved, setSaved] = useState(false)
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<DetailsValues>({
    mode: FORM_MODE,
    resolver: zodResolver(DETAILS_SCHEMA),
    defaultValues: {
      firstName: account.firstName,
      lastName: account.lastName,
      phone: normalizePhone(account.phone, DEFAULT_PHONE_COUNTRY),
    },
  })

  const submit = handleSubmit((values) => {
    setSaved(false)
    updateAccount(
      { ...values, phone: values.phone || null },
      {
        onSuccess: () => {
          reset(values)
          setSaved(true)
        },
        onError: (error) => setApiErrors(error, setError, DETAILS_FIELDS),
      },
    )
  })

  return (
    <FormStack onSubmit={submit} aria-labelledby="account-details" className={styles.root}>
      <AccountPanelHead
        id="account-details"
        title="Your details"
        lede="Used on your orders. Your phone number goes to the courier only."
      />
      <FormError message={errors.root?.server?.message} />
      <FieldGrid>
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
        <TextField label="Email" hint="· used to log in" type="email" value={account.email} disabled readOnly />
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneField label="Phone" hint="· for the courier only" error={errors.phone?.message} {...field} />
          )}
        />
      </FieldGrid>
      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary" disabled={!isDirty || isPending}>
          {isPending ? 'Saving…' : 'Save details'}
        </button>
        <SaveStatus state={saveState(isDirty, saved)} />
      </div>
    </FormStack>
  )
}
