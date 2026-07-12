export default function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 animate-pulse">
      <div className="aspect-2/3 bg-zinc-800" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-zinc-800 rounded w-3/4" />
        <div className="h-2 bg-zinc-800 rounded w-1/2" />
        <div className="flex gap-1">
          <div className="h-4 w-16 bg-zinc-800 rounded" />
          <div className="h-4 w-12 bg-zinc-800 rounded" />
        </div>
      </div>
    </div>
  )
}