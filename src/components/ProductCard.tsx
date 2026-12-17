import { Link } from 'react-router-dom'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="min-w-0">
        <h3 className="break-words text-lg font-semibold text-slate-900">
          {product.title}
        </h3>
        <p className="mt-1 break-words text-sm text-slate-600">
          {product.category}
        </p>
        <p className="mt-2 text-base font-medium text-slate-900">
          {product.price}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          to={`/products/${product.id}`}
          className="text-sm font-medium text-blue-700 underline"
        >
          Подробнее
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}