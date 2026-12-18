export default function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-900 animate-pulse">
      <div className="aspect-square bg-gray-800" />
      <div className="p-4 space-y-2">
        <div className="h-5 bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-800 rounded w-1/2" />
        <div className="h-4 bg-gray-800 rounded w-2/3" />
        <div className="h-4 bg-gray-800 rounded w-1/2" />
      </div>
    </div>
  )
}
