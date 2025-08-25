import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `block py-2 px-4 rounded hover:bg-green-600 hover:text-white ${
      pathname === path ? 'bg-green-600 text-white' : 'text-gray-700'
    }`

  return (
    <aside className="w-64 bg-white shadow-md h-screen">
      <div className="p-4 font-bold text-xl border-b">MyMeal Hub</div>
      <nav className="p-4 space-y-2">
        <Link to="overview" className={linkClass('/restaurant-dashboard/overview')}>Overview</Link>
        <Link to="menu" className={linkClass('/restaurant-dashboard/menu')}>Menu</Link>
        <Link to="restaurantorders" className={linkClass('/restaurant-dashboard/restaurantorders')}>Orders</Link>
        <Link to="profilePage" className={linkClass('/restaurant-dashboard/profile')}>Profile</Link>
      </nav>
    </aside>
  )
}

export default Sidebar
