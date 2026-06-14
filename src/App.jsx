import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FilterPanel from './components/FilterPanel'
import ResultsGrid from './components/ResultsGrid'
import Pagination from './components/Pagination'
import useNasaSearch from "./hooks/useNasaSearch"

export default function App() {
  const [query, setQuery] = useState('space')
  const [filters, setFilters] = useState({
    center: '',
    yearStart: '',
    yearEnd: '',
    pageSize: 20,
    keyword: '',
  })
  const [page, setPage] = useState(1)

  const { results, totalHits, loading, error } = useNasaSearch(query, filters, page)

  function handleSearch(q) {
    setQuery(q)
    setPage(1)
  }

  function handleFilterChange(newFilters) {
    setFilters(newFilters)
    setPage(1)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-medium text-gray-900">NASA audio explorer</h1>
        <p className="text-sm text-gray-500 mt-1">Browse, listen to, and download audio from the NASA image and video library</p>
      </div>

      <SearchBar onSearch={handleSearch} defaultValue={query} />
      <FilterPanel filters={filters} onChange={handleFilterChange} />

      {totalHits > 0 && (
        <p className="text-sm text-gray-400 mb-4">{totalHits.toLocaleString()} audio files found</p>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg mb-4">{error}</div>
      )}

      <ResultsGrid results={results} loading={loading} />

      <Pagination
        page={page}
        totalHits={totalHits}
        pageSize={filters.pageSize}
        onPageChange={setPage}
      />
    </div>
  )
}