import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import { useAuth } from '../hooks/useAuth'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const { login } = useAuth()
  const navigate = useNavigate()

  function validate() {
    const newErrors = {}

    if (!username.trim()) {
      newErrors.username = 'Username is required'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      login(username.trim())
      navigate('/dashboard')
    }
  }

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="mb-1 text-center text-2xl font-bold text-gray-800">
        🎬 Movie Dashboard
      </h1>
      <p className="mb-6 text-center text-sm text-gray-500">
        Login to continue
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Username"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={errors.username}
          placeholder="Enter username"
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          placeholder="••••••••"
        />

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition hover:bg-indigo-700"
        >
          Login
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-gray-400">
        Use any username and a password with 6+ characters.
      </p>
    </div>
  )
}

export default Login
