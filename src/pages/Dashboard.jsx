import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useMovies } from '../hooks/useMovies'
import { getFavorites, getLastSearch, LAST_SEARCH_CHANGED_EVENT } from '../utils/storage'

function Dashboard() {
  const { user } = useAuth()
  const [lastSearch, setLastSearchState] = useState(getLastSearch())
  const [favorites, setFavoritesState] = useState(getFavorites())

  const { movies } = useMovies(lastSearch)

  useEffect(() => {
    function refreshDashboardData() {
      setLastSearchState(getLastSearch())
      setFavoritesState(getFavorites())
    }

    refreshDashboardData()
    window.addEventListener(LAST_SEARCH_CHANGED_EVENT, refreshDashboardData)
    window.addEventListener('focus', refreshDashboardData)

    return () => {
      window.removeEventListener(LAST_SEARCH_CHANGED_EVENT, refreshDashboardData)
      window.removeEventListener('focus', refreshDashboardData)
    }
  }, [])

  const quickLinks = [
    { to: '/movies', label: 'Browse Movies', icon: '🎥' },
    { to: '/favorites', label: 'View Favorites', icon: '❤️' },
    { to: '/profile', label: 'My Profile', icon: '👤' },
  ]

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-gray-800">
        Welcome back, {user} 
      </h1>
      <p className="mb-6 text-gray-500">Here is your movie dashboard overview.</p>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Total Movies Found</p>
          <p className="text-3xl font-bold text-indigo-600">{movies.length}</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Favorite Movies</p>
          <p className="text-3xl font-bold text-red-500">{favorites.length}</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Recently Searched</p>
          <p className="truncate text-xl font-semibold text-gray-800">
            {lastSearch || 'No searches yet'}
          </p>
        </div>
      </div>

      <h2 className="mb-3 text-lg font-semibold text-gray-800">Quick Navigation</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="flex items-center gap-3 rounded-xl bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-2xl">{link.icon}</span>
            <span className="font-medium text-gray-700">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
