import { Link } from 'react-router-dom'

type NavigationProps = {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
      <Link to="/" className="text-blue-700 underline">
        Каталог
      </Link>
      <Link to="/favorites" className="text-blue-700 underline">
        Избранное ({favoritesCount})
      </Link>
    </nav>
  )
}