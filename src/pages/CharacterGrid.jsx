import { useCharacters } from '../hooks/useCharacters'
import { useImages } from '../hooks/useImages'
import { getPortrait } from '../api/images'
import CharacterCard from '../components/CharacterCard'
import SkeletonCard from '../components/SkeletonCard'
import Sentinel from '../components/Sentinel'

function getIdFromUrl(url) {
  const match = url.match(/\/(\d+)\/$/)
  return match ? parseInt(match[1], 10) : null
}

export default function CharacterGrid() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useCharacters()

  const { imageMap, nameMap } = useImages()

  const characters = data?.pages.flatMap((page) => page.results) ?? []

  if (isLoading) {
    return (
      <div className="p-6">
        <h1 className="text-[#FFE81F] text-4xl font-bold text-center mb-8 tracking-wide">
          Star Wars Characters
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-red-400 text-lg">Failed to load characters.</p>
        <button
          onClick={() => refetch()}
          className="px-6 py-2 bg-[#FFE81F] text-black font-bold rounded-lg hover:bg-yellow-300 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="p-6 pt-16">
      <h1 className="text-[#FFE81F] text-4xl font-bold text-center mb-8 tracking-wide">
        Star Wars Characters
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {characters.map((character) => {
          const id = getIdFromUrl(character.url)
          const portrait = getPortrait(character.url, character.name, imageMap, nameMap)
          return (
            <CharacterCard
              key={character.url}
              character={character}
              id={id}
              portrait={portrait}
            />
          )
        })}
        {isFetchingNextPage &&
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`skel-${i}`} />)}
      </div>

      {hasNextPage && !isFetchingNextPage && (
        <Sentinel onIntersect={fetchNextPage} />
      )}

      {!hasNextPage && characters.length > 0 && (
        <p className="text-center text-gray-500 mt-10 mb-6 text-sm tracking-widest uppercase">
          End of the galaxy
        </p>
      )}
    </div>
  )
}
