import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { ADDRESS_SCHEMA, FORM_MODE, PICKUP_ADDRESS_SCHEMA } from '../../constants'
import { formatCurrency } from '../../lib/currency'
import type { AddressValues, ShipMethod, ShipOption } from '../../types'
import { FieldGrid } from '../ui/FieldGrid'
import { SelectField } from '../ui/SelectField'
import { TextField } from '../ui/TextField'
import { CheckoutForm } from './CheckoutForm'
import styles from './CheckoutDeliveryForm.module.css'

export function CheckoutDeliveryForm({
  ships,
  countries,
  ship,
  onShipChange,
  address,
  onContinue,
}: {
  ships: ShipOption[]
  countries: string[]
  ship: ShipMethod
  onShipChange: (ship: ShipMethod) => void
  address: AddressValues
  onContinue: (address: AddressValues) => void
}) {
  const pickup = ship === 'pick'
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressValues>({
    mode: FORM_MODE,
    resolver: zodResolver(pickup ? PICKUP_ADDRESS_SCHEMA : ADDRESS_SCHEMA),
    defaultValues: address,
  })

  return (
    <CheckoutForm noValidate onSubmit={handleSubmit(onContinue)}>
      <fieldset>
        <legend className={`mono label-muted ${styles.legend}`}>Delivery method</legend>
        {ships.map((s) => (
          <label key={s.id} className={`${styles.shipOption} ${ship === s.id ? styles.isSelected : ''}`}>
            <input type="radio" name="ship" checked={ship === s.id} onChange={() => onShipChange(s.id)} />
            <span className={`stack ${styles.shipText}`}>
              <span className={styles.shipName}>{s.name}</span>
              <span className={`label-muted ${styles.shipDesc}`}>{s.desc}</span>
            </span>
            <span className={`disp ${styles.shipPrice}`}>{s.price ? formatCurrency(s.price) : 'Free'}</span>
          </label>
        ))}
      </fieldset>
      {!pickup && (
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
      )}
      <div className={styles.noteRow}>
        <span className="mono label-wine">Heat</span>
        <span>If it's above 28 °C on your packing day, we hold the box and email you. Wine hates hot vans.</span>
      </div>
      <button type="submit" className="btn btn-primary btn-lg">
        Continue to payment →
      </button>
    </CheckoutForm>
  )
}
