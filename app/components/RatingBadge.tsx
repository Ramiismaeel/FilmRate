const CONFIG: Record<string, { label: string; className: string }> = {
  'Internet Movie Database': {
    label: 'IMDb',
    className: 'bg-amber-400 text-zinc-900',
  },
  'Rotten Tomatoes': {
    label: '🍅 RT',
    className: 'bg-red-600 text-white',
  },
  Metacritic: {
    label: 'Meta',
    className: 'bg-green-600 text-white',
  },
}

export default function RatingBadge({ source, value }: { source: string; value: string }) {
  const cfg = CONFIG[source]
  if (!cfg) return null
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${cfg.className}`}>
      {cfg.label} {value}
    </span>
  )
}