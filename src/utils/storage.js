const TOKEN_KEY = 'token'
const USERNAME_KEY = 'username'
const FAVORITES_KEY = 'favorites'
const LAST_SEARCH_KEY = 'lastSearch'
const RECENT_SEARCHES_KEY = 'recentSearches'
const MAX_RECENT_SEARCHES = 5

export const LAST_SEARCH_CHANGED_EVENT = 'lastSearchChanged'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getUsername() {
  return sessionStorage.getItem(USERNAME_KEY)
}

export function setUsername(username) {
  sessionStorage.setItem(USERNAME_KEY, username)
}

export function removeUsername() {
  sessionStorage.removeItem(USERNAME_KEY)
}

export function getFavorites() {
  const data = localStorage.getItem(FAVORITES_KEY)
  return data ? JSON.parse(data) : []
}

export function setFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}

export function getLastSearch() {
  return localStorage.getItem(LAST_SEARCH_KEY) || ''
}

export function setLastSearch(query) {
  localStorage.setItem(LAST_SEARCH_KEY, query)
  window.dispatchEvent(new Event(LAST_SEARCH_CHANGED_EVENT))
}

export function getRecentSearches() {
  const data = localStorage.getItem(RECENT_SEARCHES_KEY)
  return data ? JSON.parse(data).slice(0, MAX_RECENT_SEARCHES) : []
}

export function addRecentSearch(query) {
  if (!query) return getRecentSearches()

  const withoutDuplicate = getRecentSearches().filter(
    (item) => item.toLowerCase() !== query.toLowerCase()
  )

  const updated = [query, ...withoutDuplicate].slice(0, MAX_RECENT_SEARCHES)
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated))
  return updated
}

export function clearRecentSearches() {
  localStorage.removeItem(RECENT_SEARCHES_KEY)
}

export function clearMovieData() {
  localStorage.removeItem(FAVORITES_KEY)
  localStorage.removeItem(LAST_SEARCH_KEY)
  localStorage.removeItem(RECENT_SEARCHES_KEY)
  window.dispatchEvent(new Event(LAST_SEARCH_CHANGED_EVENT))
}
