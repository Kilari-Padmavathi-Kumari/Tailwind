import { createContext, useState } from 'react'
import { createToken } from '../utils/jwt'
import {
  getToken,
  setToken,
  removeToken,
  getUsername,
  setUsername,
  removeUsername,
  clearMovieData,
} from '../utils/storage'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(getToken())
  const [user, setUser] = useState(getUsername())

  function login(username) {
    const currentUser = getUsername()

    if (currentUser !== username) {
      clearMovieData()
    }

    const newToken = createToken({
      username,
      iat: Date.now(),
    })

    setToken(newToken)
    setUsername(username)

    setTokenState(newToken)
    setUser(username)
  }

  function logout() {
    removeToken()
    removeUsername()
    clearMovieData()
    setTokenState(null)
    setUser(null)
  }

  const value = {
    user,
    token,
    login,
    logout,
    isAuthenticated: Boolean(token),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
