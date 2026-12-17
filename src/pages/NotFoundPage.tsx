import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-900">Маршрут не найден</h2>
      <p className="mt-2 text-slate-600">
        Проверьте адрес страницы или вернитесь в каталог.
      </p>
      <Link to="/" className="mt-4 inline-block text-blue-700 underline">
        Вернуться в каталог
      </Link>
    </section>
  )
}