export default function FilterPanel({ filters, onChange }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value })
  }

  const commonTags = [
    'launch', 'rocket', 'spacewalk', 'mission control', 'apollo',
    'shuttle', 'saturn', 'ISS', 'countdown', 'splashdown',
    'moon', 'mars', 'hubble', 'orbit', 'reentry'
  ]

  return (
    <div className="space-y-3 mb-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">NASA center</label>
          <select
            value={filters.center}
            onChange={e => update('center', e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
          >
            <option value="">All centers</option>
            <option value="JSC">JSC — Johnson</option>
            <option value="KSC">KSC — Kennedy</option>
            <option value="JPL">JPL</option>
            <option value="GSFC">GSFC — Goddard</option>
            <option value="HQ">HQ</option>
            <option value="MSFC">MSFC — Marshall</option>
            <option value="ARC">ARC — Ames</option>
            <option value="GRC">GRC — Glenn</option>
            <option value="LaRC">LaRC — Langley</option>
          </select>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Year from</label>
          <input
            type="number"
            value={filters.yearStart}
            onChange={e => update('yearStart', e.target.value)}
            placeholder="e.g. 1960"
            min="1920" max="2025"
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Year to</label>
          <input
            type="number"
            value={filters.yearEnd}
            onChange={e => update('yearEnd', e.target.value)}
            placeholder="e.g. 2024"
            min="1920" max="2025"
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Per page</label>
          <select
            value={filters.pageSize}
            onChange={e => update('pageSize', parseInt(e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs text-gray-400 mb-2 block">Quick tags</label>
        <div className="flex flex-wrap gap-2">
          {commonTags.map(tag => {
            const active = filters.keyword === tag
            return (
              <button
                key={tag}
                onClick={() => update('keyword', active ? '' : tag)}
                className={`text-xs px-3 py-1 rounded-full border transition-all ${
                  active
                    ? 'bg-gray-800 text-white border-gray-800'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}