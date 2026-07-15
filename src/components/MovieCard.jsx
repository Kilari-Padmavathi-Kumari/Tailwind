function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="h-64 w-full bg-gray-100">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="truncate text-lg font-semibold text-gray-800">{movie.title}</h3>

        <div className="mt-1 flex items-center justify-between text-sm text-gray-500">
          <span>{movie.year}</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs capitalize">
            {movie.type}
          </span>
        </div>

        {movie.rating && (
          <p className="mt-1 text-sm text-yellow-600">⭐ {movie.rating}</p>
        )}

        <button
          onClick={() => onToggleFavorite(movie)}
          className={`mt-3 w-full rounded-lg px-3 py-2 text-sm font-medium transition ${
            isFavorite
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
          }`}
        >
          {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  )
}

export default MovieCard
