import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { decodeToken } from '../utils/jwt'

function Profile() {
  const { user, token, logout } = useAuth()
  const navigate = useNavigate()

  const payload = decodeToken(token)

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Profile</h1>

      <div className="max-w-md rounded-xl bg-white p-6 shadow">
        <h2 className="mb-3 text-lg font-semibold text-gray-700">User Details</h2>
        <p className="mb-1 text-sm text-gray-500">Username</p>
        <p className="mb-4 font-medium text-gray-800">{user}</p>

        <p className="mb-1 text-sm text-gray-500">Logged in at</p>
        <p className="mb-4 font-medium text-gray-800">
          {payload ? new Date(payload.iat).toLocaleString() : 'Unknown'}
        </p>

        <button
          onClick={handleLogout}
          className="w-full rounded-lg bg-red-500 py-2 font-medium text-white transition hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Profile
