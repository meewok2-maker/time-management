import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navigation">
      <div className="nav-container">
        <h1 className="nav-title">⏰ Time Helper</h1>
        <ul className="nav-links">
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/timers" className={isActive('/timers') ? 'active' : ''}>
              Timers
            </Link>
          </li>
          <li>
            <Link to="/progress" className={isActive('/progress') ? 'active' : ''}>
              Progress
            </Link>
          </li>
          <li>
            <Link to="/settings" className={isActive('/settings') ? 'active' : ''}>
              Settings
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation

