import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

type CatalogPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [appliedQuery, setAppliedQuery] = useState('')

  const normalizedQuery = appliedQuery.toLowerCase()
  const filteredProducts = normalizedQuery
    ? products.filter((product) =>
        product.title.toLowerCase().includes(normalizedQuery),
      )
    : products

  return (
    <section className="min-w-0">
      <SearchForm onSearch={setAppliedQuery} />

      {status === 'loading' || status === 'error' ? (
        <RequestState status={status} />
      ) : appliedQuery !== '' && filteredProducts.length === 0 ? (
        <p className="text-slate-600">Ничего не найдено</p>
      ) : (
        <ProductList
          products={filteredProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}