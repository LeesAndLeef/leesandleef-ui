import { useState } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { ProductBuyRow } from '../../components/product/ProductBuyRow'
import { ProductClubNudge } from '../../components/product/ProductClubNudge'
import { ProductGrowerQuote } from '../../components/product/ProductGrowerQuote'
import { ProductHeading } from '../../components/product/ProductHeading'
import { ProductHero } from '../../components/product/ProductHero'
import { ProductOptionPicker } from '../../components/product/ProductOptionPicker'
import { ProductPerks } from '../../components/product/ProductPerks'
import { ProductTags } from '../../components/product/ProductTags'
import { RelatedProducts } from '../../components/product/RelatedProducts'
import { WineDetails } from '../../components/wine/WineDetails'
import { WineGallery } from '../../components/wine/WineGallery'
import { DEFAULT_WINE_VOLUME } from '../../constants'
import { useAddToCart } from '../../hooks/cart/useAddToCart'
import { useGrower } from '../../hooks/grower/useGrower'
import { useProduct } from '../../hooks/product/useProduct'
import { useWine } from '../../hooks/wine/useWine'
import { winePath } from '../../lib/paths'
import { productPlace, productRegion } from '../../lib/productPlace'
import { chosenVintage, wineTypePath, wineVintageOptions } from '../../lib/wine'
import { HOME_ROUTE, WINES_ROUTE } from '../../routes'
import NotFoundPage from '../NotFound/NotFoundPage'
import { WINE_ADDED_NOTE, WINE_PERKS, WINE_RELATED_LINK } from './constants'

export default function WinePage() {
  const { id } = useParams()
  const { pathname } = useLocation()
  const addToCart = useAddToCart()
  const wine = useWine(id)
  const product = useProduct(id)
  const grower = useGrower(wine?.growerId)
  const [vintageId, setVintageId] = useState<string>()

  if (!product) return <NotFoundPage />
  if (!wine || pathname !== winePath(wine)) return <Navigate to={product.path} replace />

  const { detail } = wine
  const where = productPlace(wine.region, grower)
  const vintage = chosenVintage(wine, vintageId)

  return (
    <>
      <ProductHero
        crumbs={[
          { label: 'Home', to: HOME_ROUTE },
          { label: 'Wine', to: WINES_ROUTE },
          { label: wine.type, to: wineTypePath(wine.type) },
          { label: wine.name },
        ]}
        gallery={<WineGallery wine={wine} vintage={vintage} />}
      >
        <ProductHeading
          meta={[wine.type, productRegion(wine.region), wine.volume ?? DEFAULT_WINE_VOLUME, `${wine.abv} abv`]}
          title={vintage.name}
          grower={grower}
          producer={wine.growerName}
        />
        <p className="lede">{detail.story}</p>
        <ProductTags tags={detail.tags} notice="18+ only" />
        {wine.vintages.length > 1 && (
          <ProductOptionPicker
            legend="Vintage"
            options={wineVintageOptions(wine)}
            value={vintage.id}
            onChange={setVintageId}
          />
        )}
        <ProductBuyRow
          unitPrice={vintage.price}
          addedNote={WINE_ADDED_NOTE}
          onAdd={(qty) => addToCart([{ id: vintage.id, qty }])}
        />
        <ProductPerks perks={WINE_PERKS} />
        <ProductClubNudge />
      </ProductHero>

      <WineDetails detail={detail} />
      {grower && <ProductGrowerQuote quote={detail.quote} grower={grower} where={where} />}
      <RelatedProducts title="If you like this" link={WINE_RELATED_LINK} items={detail.related} />
    </>
  )
}
