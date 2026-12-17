import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

type ProductPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()

  if (status === 'loading' || status === 'error') {
    return <RequestState status={status} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-slate-900">Товар не найден</h2>
        <Link to="/" className="mt-4 inline-block text-blue-700 underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="break-words text-2xl font-bold text-slate-900">
        {product.title}
      </h2>
      <p className="mt-2 break-words text-slate-600">
        Категория: {product.category}
      </p>
      <p className="mt-2 text-xl font-semibold text-slate-900">
        Цена: {product.price}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
        <Link to="/" className="text-blue-700 underline">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}