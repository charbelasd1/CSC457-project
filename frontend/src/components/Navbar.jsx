// Import routing components from React Router
import { Link, NavLink } from 'react-router-dom'
// Import theme context hook for dark/light mode functionality
import { useTheme } from '../contexts/ThemeContext'
// Import shopping cart component
import Cart from './Cart.jsx'

// Navbar component - Main navigation header for the application
export default function Navbar() {
  // Get current theme and theme toggle function from context
  const { theme, toggleTheme } = useTheme()

  return (
    // Main header container with navbar styling
    <header className="navbar">
      {/* Inner container with responsive width */}
      <div className="navbar-inner container">
        {/* Brand logo and name with link to homepage */}
        <Link to="/" className="brand">
          {/* SVG logo icon */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          ISHTARI E
        </Link>
        {/* Container for navigation links and controls */}
        <div className="flex items-center gap-6">
          {/* Main navigation menu */}
          <nav className="nav">
            {/* NavLink automatically adds 'active' class when route matches */}
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/products/new">Add Product</NavLink>
          </nav>
          {/* Theme toggle button - switches between light/dark mode */}
          <button 
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {/* Conditional rendering based on current theme */}
            {theme === 'light' ? (
              // Moon icon for light mode (clicking switches to dark)
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            ) : (
              // Sun icon for dark mode (clicking switches to light)
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5"/>
                <path d="m12 1-1.5 1.5M12 23l-1.5-1.5M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            )}
          </button>
          {/* Shopping cart component */}
          <Cart />
        </div>
      </div>
    </header>
  )
}