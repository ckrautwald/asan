import { useState, useEffect } from 'react'

export default function AudioCard({ item }) {
  const d = item.data?.[0]
  const [audioUrl, setAudioUrl] = useState(null)
  const [audioLoading, setAudioLoading] = useState(true)

  useEffect(() => {
    async function fetchAsset() {
      try {
        const res = await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(d.nasa_id)}`)
        const data = await res.json()
        const items = data.collection?.items || []
        const url = items.find(i => /\.(mp3|wav|ogg|m4a|aac)$/i.test(i.href))?.href
        setAudioUrl(url || null)
      } catch {
        setAudioUrl(null)
      } finally {
        setAudioLoading(false)
      }
    }
    if (d?.nasa_id) fetchAsset()
  }, [d?.nasa_id])

  if (!d) return null

  const year = d.date_created ? new Date(d.date_created).getFullYear() : null
  const keywords = (d.keywords || []).slice(0, 5)

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4">
      <div className="flex justify-between items-start gap-3 mb-1">
        <h2 className="text-sm font-medium text-gray-900 leading-snug">{d.title || 'Untitled'}</h2>
        {d.center && (
          <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md shrink-0">{d.center}</span>
        )}
      </div>

      <div className="flex gap-3 text-xs text-gray-400 mb-2">
        {year && <span>{year}</span>}
        <span>{d.nasa_id}</span>
      </div>

      {d.description && (
        <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-3">{d.description}</p>
      )}

      {keywords.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-3">
          {keywords.map(k => (
            <span key={k} className="text-xs px-1.5 py-0.5 bg-gray-50 text-gray-400 rounded">{k}</span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        {audioLoading && (
          <span className="text-xs text-gray-400">Loading audio...</span>
        )}
        {!audioLoading && audioUrl && (
          <>
            <audio controls src={audioUrl} preload="none" className="h-8 flex-1 min-w-[180px]" />
            <a
              href={audioUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3 py-1 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 flex items-center gap-1"
            >
              Download
            </a>
          </>
        )}
        {!audioLoading && !audioUrl && (
          <span className="text-xs text-gray-400">Audio not directly streamable</span>
        )}
      </div>
    </div>
  )
}
