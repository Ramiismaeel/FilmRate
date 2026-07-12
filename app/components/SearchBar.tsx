import type { MediaType } from '@/app/lib/types'

const TYPES: { label: string; value: MediaType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Movies', value: 'movie' },
  { label: 'Series', value: 'series' },
]

interface Props {
  query: string
  type: MediaType | 'all'
  onQueryChange: (v: string) => void
  onTypeChange: (v: MediaType | 'all') => void
}

export default function SearchBar({ query, type, onQueryChange, onTypeChange }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
      <input
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search for a movie or series..."
        className="flex-1 rounded-xl bg-zinc-800 border border-zinc-700 px-4 py-3 text-white
                   placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
      />
      <div className="flex gap-1 bg-zinc-800 border border-zinc-700 rounded-xl p-1">
        {TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => onTypeChange(t.value)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
              ${type === t.value
                ? 'bg-amber-400 text-zinc-900'
                : 'text-zinc-400 hover:text-white'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}