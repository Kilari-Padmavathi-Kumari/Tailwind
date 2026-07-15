import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'
import { useMovies } from '../hooks/useMovies'
import {
  getFavorites,
  setFavorites,
  setLastSearch,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
} from '../utils/storage'

function Movies() {
  const [searchText, setSearchText] = useState('')
  const [query, setQuery] = useState('')
  const [favorites, setFavoritesState] = useState(getFavorites())
  const [recentSearches, setRecentSearches] = useState(getRecentSearches())

  const { movies, loading, error } = useMovies(query)

  useEffect(() => {
    setFavorites(favorites)
  }, [favorites])

  function handleSearchTextChange(value) {
    setSearchText(value)
  }

  useEffect(() => {
    const text = searchText.trim()
    const timeoutId = setTimeout(() => {
      setQuery(text)

      if (text) {
        setLastSearch(text)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchText])

  function handleSearch(text) {
    setSearchText(text)
    setQuery(text)

    if (text) {
      setLastSearch(text)
      setRecentSearches(addRecentSearch(text))
    }
  }

  function handleClearRecentSearches() {
    clearRecentSearches()
    setRecentSearches([])
  }

  function isFavorite(movie) {
    return favorites.some((fav) => fav.id === movie.id)
  }

  function toggleFavorite(movie) {
    if (isFavorite(movie)) {
      setFavoritesState(favorites.filter((fav) => fav.id !== movie.id))
    } else {
      setFavoritesState([...favorites, movie])
    }
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Movies</h1>

      <div className="mb-6 max-w-lg">
        <SearchBar
          value={searchText}
          onChange={handleSearchTextChange}
          onSearch={handleSearch}
        />
      </div>

      {loading && <Loading />}

      {!loading && error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
      )}

      {!loading && !error && query && movies.length === 0 && (
        <p className="rounded-lg bg-gray-100 p-4 text-gray-500">
          No results found for "{query}".
        </p>
      )}

      {!loading && !query && recentSearches.length === 0 && (
        <p className="rounded-lg bg-gray-100 p-4 text-gray-500">
          Search for a movie or show to get started.
        </p>
      )}

      {!loading && !query && recentSearches.length > 0 && (
        <div className="flex max-w-lg items-start justify-between gap-4 rounded-lg bg-gray-100 p-4">
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleSearch(term)}
                className="rounded-full bg-white px-4 py-1 text-sm text-indigo-600 shadow transition hover:bg-indigo-50"
              >
                {term}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleClearRecentSearches}
            className="shrink-0 rounded-full bg-gray-200 px-4 py-1 text-sm text-gray-700 shadow transition hover:bg-gray-300"
          >
            Clear
          </button>
        </div>
      )}

      {!loading && movies.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={isFavorite(movie)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Movies
