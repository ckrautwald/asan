import { useState, useEffect } from 'react'

export default function useNasaSearch(query, filters, page) {
  const [results, setResults] = useState([])
  const [totalHits, setTotalHits] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchResults() {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams({
        media_type: 'audio',
        page_size: filters.pageSize,
        page,
      })
      if (query) params.set('q', query)
      if (filters.center) params.set('center', filters.center)
      if (filters.yearStart) params.set('year_start', filters.yearStart)
      if (filters.yearEnd) params.set('year_end', filters.yearEnd)
      if (filters.keyword) params.set('keywords', filters.keyword)

      try {
        const res = await fetch(`https://images-api.nasa.gov/search?${params}`)
        if (!res.ok) throw new Error(`API error ${res.status}`)
        const data = await res.json()
        const EXCLUDE_TERMS = ['hwhap', 'houston we have a podcast', 'podcast', 'episode']
        const filtered = (data.collection?.items || []).filter(item => {
          const d = item.data?.[0]
          if (!d) return false
          const searchable = `${d.title || ''} ${d.description || ''} ${(d.keywords || []).join(' ')}`.toLowerCase()
          return !EXCLUDE_TERMS.some(term => searchable.includes(term))
        })

setResults(filtered)
        setTotalHits(data.collection?.metadata?.total_hits || 0)
      } catch (err) {
        setError('Could not load results. The NASA API may be temporarily unavailable.')
        setResults([])
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query, filters, page])

  return { results, totalHits, loading, error }
}