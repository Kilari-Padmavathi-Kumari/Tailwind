import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between bg-gray-900 px-6 text-white shadow-md">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🎬</span>
        <span className="text-lg font-semibold">Movie Dashboard</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-300">Hi, {user}</span>
        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-500 px-4 py-1.5 text-sm font-medium transition hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
