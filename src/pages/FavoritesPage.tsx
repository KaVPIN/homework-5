import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

type FavoritesPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  if (status === 'loading' || status === 'error') {
    return <RequestState status={status} />
  }

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  if (favoriteProducts.length === 0) {
    return <p className="text-slate-600">В избранном пока ничего нет</p>
  }

  return (
    <ProductList
      products={favoriteProducts}
      favoriteIds={favoriteIds}
      onToggleFavorite={onToggleFavorite}
    />
  )
}