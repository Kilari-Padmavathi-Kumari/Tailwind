import { useState } from 'react'
import MovieCard from '../components/MovieCard'
import { getFavorites, setFavorites } from '../utils/storage'

function Favorites() {
  const [favorites, setFavoritesState] = useState(getFavorites())

  function removeFavorite(movie) {
    const updated = favorites.filter((fav) => fav.id !== movie.id)
    setFavoritesState(updated)
    setFavorites(updated)
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Favorites</h1>

      {favorites.length === 0 ? (
        <p className="rounded-lg bg-gray-100 p-4 text-gray-500">
          You have no favorite movies yet. Go add some from the Movies page!
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              onToggleFavorite={removeFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
