import { useParams, Link } from 'react-router-dom'
import { useCharacters } from '../hooks/useCharacters'
import { useImages } from '../hooks/useImages'
import { usePlanet } from '../hooks/usePlanet'
import { getPortrait } from '../api/images'

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-800">
      <dt className="text-gray-500 text-sm">{label}</dt>
      <dd className="text-gray-100 text-sm capitalize">{value}</dd>
    </div>
  )
}

export default function CharacterDetail() {
  const { id } = useParams()
  const numId = parseInt(id, 10)

  const { data, isLoading: charsLoading } = useCharacters()
  const { imageMap, nameMap } = useImages()

  const characters = data?.pages.flatMap((page) => page.results) ?? []
  const character = characters.find((c) => c.url.includes(`/${numId}/`))

  const { data: planet, isLoading: planetLoading } = usePlanet(character?.homeworld)

  if (charsLoading || !character) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Loading character…</p>
      </div>
    )
  }

  const portrait = getPortrait(character.url, character.name, imageMap, nameMap)

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-[#FFE81F] hover:underline mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE81F] rounded"
      >
        ← Back
      </Link>

      <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-900">
        <div className="aspect-square max-h-96 overflow-hidden bg-gray-800">
          <img
            src={portrait}
            alt={character.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="p-6">
          <h1 className="text-[#FFE81F] text-3xl font-bold mb-6">{character.name}</h1>

          <dl className="space-y-0">
            <StatRow label="Height" value={`${character.height} cm`} />
            <StatRow label="Mass" value={`${character.mass} kg`} />
            <StatRow label="Birth Year" value={character.birth_year} />
            <StatRow label="Gender" value={character.gender} />
            <StatRow label="Eye Color" value={character.eye_color} />
            <StatRow label="Hair Color" value={character.hair_color} />
            <StatRow label="Skin Color" value={character.skin_color} />
          </dl>

          <h2 className="text-[#FFE81F] text-xl font-semibold mt-8 mb-4">Homeworld</h2>
          {planetLoading ? (
            <p className="text-gray-500 text-sm">Loading planet data…</p>
          ) : planet ? (
            <dl className="space-y-0">
              <StatRow label="Name" value={planet.name} />
              <StatRow label="Climate" value={planet.climate} />
              <StatRow label="Terrain" value={planet.terrain} />
            </dl>
          ) : (
            <p className="text-gray-500 text-sm">Planet data unavailable.</p>
          )}
        </div>
      </div>
    </div>
  )
}
