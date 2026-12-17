type RequestStateProps = {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p className="text-slate-600">Загрузка товаров…</p>
  }

  return <p className="text-red-700">Не удалось загрузить товары</p>
}