import AudioCard from './AudioCard'

export default function ResultsGrid({ results, loading }) {
  if (loading) {
    return <p className="text-sm text-gray-400 text-center py-12">Searching NASA library…</p>
  }

  if (!results.length) {
    return <p className="text-sm text-gray-400 text-center py-12">No audio files found. Try a different search term.</p>
  }

  return (
    <div className="flex flex-col gap-3">
      {results.map(item => (
        <AudioCard key={item.data?.[0]?.nasa_id} item={item} />
      ))}
    </div>
  )
}