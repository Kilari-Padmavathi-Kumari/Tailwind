import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <p className="text-6xl">🎬</p>
      <h1 className="mt-4 text-3xl font-bold text-gray-800">Page Not Found</h1>
      <p className="mt-2 text-gray-500">
        Sorry, the page you are looking for does not exist.
      </p>

      <button
        onClick={() => navigate(-1)}
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700"
      >
        Go Back
      </button>
    </div>
  )
}

export default NotFound
