import { useState } from 'react'
import type { FormEvent } from 'react'

type SearchFormProps = {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = value.trim()

    if (trimmed.length === 0) {
      setError('Введите название товара')
      return
    }

    if (trimmed.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmed)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-start"
    >
      <div className="min-w-0 flex-1">
        <label htmlFor="search" className="block text-sm font-medium text-slate-700">
          Поиск товара
        </label>
        <input
          id="search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="mt-1 w-full min-w-0 rounded border border-slate-300 px-3 py-2 text-slate-900"
        />
        {error !== '' && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
      <button
        type="submit"
        className="shrink-0 rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 sm:mt-6"
      >
        Найти
      </button>
    </form>
  )
}