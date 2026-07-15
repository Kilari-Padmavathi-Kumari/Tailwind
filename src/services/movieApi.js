const BASE_URL = 'https://www.omdbapi.com/'
const API_KEY = import.meta.env.VITE_OMDB_API_KEY

const SEARCH_ALIASES = {
  bahubali: 'baahubali',
}

function formatMovie(item) {
  return {
    id: item.imdbID,
    title: item.Title,
    year: item.Year,
    poster: item.Poster && item.Poster !== 'N/A' ? item.Poster : null,
    rating: null,
    type: item.Type,
  }
}

function getSearchQuery(query) {
  const trimmed = query.trim()
  return SEARCH_ALIASES[trimmed.toLowerCase()] || trimmed
}

async function fetchMovieByTitle(query, signal) {
  const url = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(query)}`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error('Network error while fetching movies')
  }

  const data = await response.json()
  return data.Response === 'True' ? [formatMovie(data)] : []
}

export async function searchMovies(query, signal) {
  if (!API_KEY) {
    throw new Error('Missing OMDb API key. Add VITE_OMDB_API_KEY to your .env file.')
  }

  const searchQuery = getSearchQuery(query)
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchQuery)}`

  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error('Network error while fetching movies')
  }

  const data = await response.json()

  if (data.Response === 'False') {
    return fetchMovieByTitle(searchQuery, signal)
  }

  return data.Search.map(formatMovie)
}
