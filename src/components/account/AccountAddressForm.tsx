import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FORM_MODE } from '../../constants'
import { useUpdateAccount } from '../../hooks/account/useUpdateAccount'
import { saveState, setApiErrors } from '../../lib/forms'
import type { ApiError } from '../../services/ApiError'
import type { Account } from '../../types'
import { FieldGrid } from '../ui/FieldGrid'
import { FormError } from '../ui/FormError'
import { FormStack } from '../ui/FormStack'
import { SelectField } from '../ui/SelectField'
import { TextField } from '../ui/TextField'
import { AccountPanelHead } from './AccountPanelHead'
import { ADDRESS_FIELDS, ADDRESS_ISSUE_PREFIX, ADDRESS_SCHEMA } from './constants'
import { SaveStatus } from './SaveStatus'
import type { AddressValues } from './types'
import styles from './AccountAddressForm.module.css'

export function AccountAddressForm({ address, countries }: Pick<Account, 'address'> & { countries: string[] }) {
  const { mutate: updateAccount, isPending } = useUpdateAccount()
  const [saved, setSaved] = useState(false)
  const empty = { street: '', postcode: '', city: '', country: countries[0] ?? '', door: '' }
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<AddressValues>({
    mode: FORM_MODE,
    resolver: zodResolver(ADDRESS_SCHEMA),
    defaultValues: address ? { ...address, door: address.door ?? '' } : empty,
  })

  const onError = (error: ApiError) => setApiErrors(error, setError, ADDRESS_FIELDS, ADDRESS_ISSUE_PREFIX)

  const submit = handleSubmit((values) => {
    setSaved(false)
    updateAccount(
      { address: { ...values, door: values.door || undefined } },
      {
        onSuccess: () => {
          reset(values)
          setSaved(true)
        },
        onError,
      },
    )
  })

  function removeAddress() {
    setSaved(false)
    updateAccount({ address: null }, { onSuccess: () => reset(empty), onError })
  }

  return (
    <FormStack onSubmit={submit} aria-labelledby="account-address" className={styles.root}>
      <AccountPanelHead
        id="account-address"
        title="Delivery address"
        lede="Checkout fills this in for you. Each order also saves its address here."
      />
      <FormError message={errors.root?.server?.message} />
      <FieldGrid>
        <TextField
          label="Street and number"
          autoComplete="street-address"
          error={errors.street?.message}
          wide
          {...register('street')}
        />
        <TextField
          label="Postcode"
          autoComplete="postal-code"
          error={errors.postcode?.message}
          {...register('postcode')}
        />
        <TextField label="City" autoComplete="address-level2" error={errors.city?.message} {...register('city')} />
        <SelectField
          label="Country"
          autoComplete="country-name"
          options={countries}
          error={errors.country?.message}
          {...register('country')}
        />
        <TextField label="Floor / door code" hint="· optional" error={errors.door?.message} {...register('door')} />
      </FieldGrid>
      <p className={styles.note}>
        <span className="mono label-wine">Note</span>
        <span>We deliver to the EU only. Boxes with wine need an adult (18+) to sign for them.</span>
      </p>
      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary" disabled={!isDirty || isPending}>
          {isPending ? 'Saving…' : 'Save address'}
        </button>
        {address && (
          <button type="button" className="link-btn" onClick={removeAddress} disabled={isPending}>
            Remove address
          </button>
        )}
        <SaveStatus state={saveState(isDirty, saved)} />
      </div>
    </FormStack>
  )
}
