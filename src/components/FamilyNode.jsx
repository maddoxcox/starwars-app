import { Link } from 'react-router-dom'

export default function FamilyNode({ id, name, portrait, nodeRef }) {
  return (
    <Link
      to={`/character/${id}`}
      ref={nodeRef}
      className="flex flex-col items-center gap-2 group w-24 focus-visible:outline-none"
    >
      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-700 group-hover:border-[#FFE81F] transition-colors">
        <img
          src={portrait}
          alt={name}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <span className="text-xs text-gray-300 group-hover:text-[#FFE81F] text-center leading-tight transition-colors">
        {name}
      </span>
    </Link>
  )
}
