import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { CartLayout } from '../../components/cart/CartLayout'
import { CheckoutConfirmation } from '../../components/checkout/CheckoutConfirmation'
import { CheckoutDeliveryForm } from '../../components/checkout/CheckoutDeliveryForm'
import { CheckoutDetailsForm } from '../../components/checkout/CheckoutDetailsForm'
import { CheckoutFooter } from '../../components/checkout/CheckoutFooter'
import { CheckoutHeader } from '../../components/checkout/CheckoutHeader'
import { CheckoutHeading } from '../../components/checkout/CheckoutHeading'
import { CheckoutPaymentForm } from '../../components/checkout/CheckoutPaymentForm'
import { CheckoutPayments } from '../../components/checkout/CheckoutPayments'
import { CheckoutReview } from '../../components/checkout/CheckoutReview'
import { CheckoutStep } from '../../components/checkout/CheckoutStep'
import { CheckoutSummary } from '../../components/checkout/CheckoutSummary'
import { CheckoutSummaryBar } from '../../components/checkout/CheckoutSummaryBar'
import type { CheckoutDetails, PlacedCart } from '../../components/checkout/types'
import { ErrorPage } from '../../components/layout/ErrorPage'
import { FallbackPage } from '../../components/layout/FallbackPage'
import { PageLayout } from '../../components/layout/PageLayout'
import { useRequireAccount } from '../../hooks/account/useRequireAccount'
import { useCart } from '../../hooks/cart/useCart'
import { useShippingOptions } from '../../hooks/cart/useShippingOptions'
import { useSite } from '../../hooks/site/useSite'
import { addressFromAccount, detailsFromAccount, placeOrderInput } from '../../lib/checkout'
import { formatCurrency } from '../../lib/currency'
import { shipCountryNames } from '../../lib/site'
import { CART_ROUTE } from '../../routes'
import type { AddressValues, PlacedOrder, ShipMethod } from '../../types'

export default function CheckoutPage() {
  const cartQuery = useCart()
  const shipsQuery = useShippingOptions()
  const site = useSite()
  const countries = shipCountryNames(site)
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)
  const [placedCart, setPlacedCart] = useState<PlacedCart>({ lines: [], count: 0, ageCheck: false })
  const [step, setStep] = useState(1)
  const accountQuery = useRequireAccount()
  const [enteredDetails, setEnteredDetails] = useState<CheckoutDetails | null>(null)
  const [enteredAddress, setEnteredAddress] = useState<AddressValues | null>(null)
  const [ship, setShip] = useState<ShipMethod>('std')

  if (cartQuery.isError || shipsQuery.isError || accountQuery.isError)
    return <ErrorPage onRetry={() => (cartQuery.refetch(), shipsQuery.refetch(), accountQuery.refetch())} />
  if (cartQuery.isPending || shipsQuery.isPending || !accountQuery.data) return <FallbackPage />

  const account = accountQuery.data
  const details = enteredDetails ?? detailsFromAccount(account)
  const address = enteredAddress ?? addressFromAccount(account, countries)
  const cart = cartQuery.data
  const ships = shipsQuery.data
  const { lines, totals } = cart
  if (!placed && placedCart.lines.length === 0 && lines.length === 0) return <Navigate to={CART_ROUTE} replace />

  const needsAge = totals.ageCheck
  const curShip = ships.find((s) => s.id === ship) ?? ships[0]
  const total = curShip.total
  const fullName = `${details.first} ${details.last}`.trim()
  const addressLine =
    ship === 'pick' ? null : `${address.street}, ${address.postcode} ${address.city}, ${address.country}`
  const shipPrice = curShip.price ? formatCurrency(curShip.price, { cents: true }) : 'Free'

  const summary = {
    placed: Boolean(placed),
    totals,
    promo: cart.promo,
    delivery: curShip,
    total: placed ? placed.order.total : total,
  }
  const summaryLines = placed ? placedCart.lines : lines

  function placeOrder(order: PlacedOrder) {
    setPlaced(order)
    window.scrollTo(0, 0)
  }

  return (
    <PageLayout header={<CheckoutHeader showBackToCart={!placed} />} footer={<CheckoutFooter />}>
      <CheckoutHeading step={step} placed={Boolean(placed)} />
      <CartLayout
        variant="checkout"
        main={
          placed ? (
            <CheckoutConfirmation order={placed.order} ageCheck={placedCart.ageCheck} />
          ) : (
            <CheckoutPayments total={total}>
              <CheckoutStep
                n={1}
                title="Your details"
                step={step}
                onEdit={() => setStep(1)}
                summary={`${fullName} · ${details.email}${needsAge ? ' · 18+ confirmed' : ''}`}
              >
                <CheckoutDetailsForm
                  details={details}
                  needsAge={needsAge}
                  onContinue={(values) => {
                    setEnteredDetails(values)
                    setStep(2)
                  }}
                />
              </CheckoutStep>
              <CheckoutStep
                n={2}
                title="Delivery"
                step={step}
                onEdit={() => setStep(2)}
                summary={[curShip.name, shipPrice, addressLine].filter(Boolean).join(' · ')}
              >
                <CheckoutDeliveryForm
                  ships={ships}
                  countries={countries}
                  ship={ship}
                  onShipChange={setShip}
                  address={address}
                  onContinue={(values) => {
                    setEnteredAddress(values)
                    setStep(3)
                  }}
                />
              </CheckoutStep>
              <CheckoutStep n={3} title="Review" step={step} onEdit={() => setStep(3)}>
                <CheckoutReview
                  lines={lines}
                  total={total}
                  contact={`${fullName} · ${details.email}`}
                  shipTo={addressLine ?? `${site.street}, ${site.city}`}
                  delivery={`${curShip.name} · ${shipPrice}`}
                  giftNote={cart.giftNote}
                  onContinue={() => setStep(4)}
                />
              </CheckoutStep>
              <CheckoutStep n={4} title="Payment" step={step} last preload>
                <CheckoutPaymentForm
                  input={placeOrderInput(details, ship, address)}
                  open={step === 4}
                  total={total}
                  needsAge={needsAge}
                  onStart={() => setPlacedCart({ lines, count: totals.count, ageCheck: needsAge })}
                  onPlaced={placeOrder}
                />
              </CheckoutStep>
            </CheckoutPayments>
          )
        }
        compactSummary={
          <CheckoutSummaryBar lines={summaryLines} count={placed ? placedCart.count : totals.count} {...summary} />
        }
        summary={<CheckoutSummary lines={summaryLines} {...summary} />}
      />
    </PageLayout>
  )
}
