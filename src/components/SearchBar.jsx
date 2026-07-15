function SearchBar({ value, onChange, onSearch }) {
  function handleSubmit(e) {
    e.preventDefault()
    onSearch(value.trim())
  }

  function handleChange(e) {
    const newValue = e.target.value
    onChange(newValue)

    if (newValue.trim() === '') {
      onSearch('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search movies or shows..."
        className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700"
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar
