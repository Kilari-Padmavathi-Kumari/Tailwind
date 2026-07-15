import { useState, useEffect } from 'react'
import { searchMovies } from '../services/movieApi'

export function useMovies(query) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!query) {
      setMovies([])
      return
    }

    const controller = new AbortController()

    async function loadMovies() {
      setLoading(true)
      setError('')

      try {
        const results = await searchMovies(query, controller.signal)
        setMovies(results)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while fetching movies.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadMovies()

    return () => controller.abort()
  }, [query])

  return { movies, loading, error }
}
