import { Link } from 'react-router-dom'

export default function CharacterCard({ character, id, portrait }) {
  return (
    <Link
      to={`/character/${id}`}
      className="rounded-xl overflow-hidden border border-gray-800 bg-gray-900 hover:border-[#FFE81F] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE81F] block"
    >
      <div className="aspect-square overflow-hidden bg-gray-800">
        <img
          src={portrait}
          alt={character.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-[#FFE81F] font-bold text-lg mb-2 truncate">{character.name}</h2>
        <dl className="text-sm text-gray-400 space-y-1">
          <div className="flex justify-between">
            <dt>Height</dt>
            <dd className="text-gray-200">{character.height} cm</dd>
          </div>
          <div className="flex justify-between">
            <dt>Mass</dt>
            <dd className="text-gray-200">{character.mass} kg</dd>
          </div>
          <div className="flex justify-between">
            <dt>Born</dt>
            <dd className="text-gray-200">{character.birth_year}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Gender</dt>
            <dd className="text-gray-200 capitalize">{character.gender}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Eyes</dt>
            <dd className="text-gray-200 capitalize">{character.eye_color}</dd>
          </div>
        </dl>
      </div>
    </Link>
  )
}
