function InputField({ label, type = 'text', name, value, onChange, error, placeholder }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border px-3 py-2 outline-none transition focus:ring-2 ${
          error
            ? 'border-red-400 focus:ring-red-300'
            : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default InputField
