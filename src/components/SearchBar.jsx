import { useState } from 'react'

export default function SearchBar({ onSearch, defaultValue }) {
  const [value, setValue] = useState(defaultValue)

  function handleKeyDown(e) {
    if (e.key === 'Enter') onSearch(value)
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search audio files… e.g. apollo, launch, mission control"
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
      />
      <button
        onClick={() => onSearch(value)}
        className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-95 transition-all"
      >
        Search
      </button>
    </div>
  )
}