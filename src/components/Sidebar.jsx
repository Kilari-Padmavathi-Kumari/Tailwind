import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/movies', label: 'Movies', icon: '🎥' },
  { to: '/favorites', label: 'Favorites', icon: '❤️' },
  { to: '/profile', label: 'Profile', icon: '👤' },
]

function Sidebar() {
  return (
    <aside className="hidden min-h-[calc(100vh-4rem)] w-56 shrink-0 border-r border-gray-200 bg-white p-4 sm:block">
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
