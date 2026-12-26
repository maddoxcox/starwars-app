import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-black border border-b border-gray-800 py-5 mb-0 flex items-center justify-center gap-16">
      <div className="flex items-center gap-16">
      <span className="text-[#FFE81F] font-bold tracking-widest text-base uppercase">
        Star Wars
      </span>
      <div className="flex gap-8">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? 'text-[#FFE81F] font-semibold text-base'
              : 'text-gray-400 hover:text-gray-200 text-base transition-colors'
          }
        >
          Characters
        </NavLink>
        <NavLink
          to="/family-tree"
          className={({ isActive }) =>
            isActive
              ? 'text-[#FFE81F] font-semibold text-base'
              : 'text-gray-400 hover:text-gray-200 text-base transition-colors'
          }
        >
          Family Tree
        </NavLink>
      </div>
      </div>
    </nav>
  )
}
