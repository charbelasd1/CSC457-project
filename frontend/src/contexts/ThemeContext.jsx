/**
 * ThemeContext.jsx
 * 
 * This file implements a theme management system for the application using React Context.
 * It provides light/dark theme functionality with persistence and system preference detection.
 */

// Import necessary React hooks for context, state, and side effects
import { createContext, useContext, useEffect, useState } from 'react'

// Create a context for theme-related data and functions
const ThemeContext = createContext()

/**
 * ThemeProvider component
 * 
 * Manages the application's theme state and provides theme-related functionality
 * to all child components through React Context.
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that will have access to theme context
 */
export function ThemeProvider({ children }) {
  // Initialize theme state with a function to determine initial value
  const [theme, setTheme] = useState(() => {
    // Check localStorage first for user's previous preference
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    
    // If no saved preference, use system preference (dark/light mode)
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  // Effect to apply theme changes to the document and save to localStorage
  useEffect(() => {
    // Apply theme by setting data-theme attribute on document root
    document.documentElement.setAttribute('data-theme', theme)
    // Persist theme choice in localStorage for future visits
    localStorage.setItem('theme', theme)
  }, [theme]) // Re-run when theme changes

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  // Provide theme state and toggle function to children
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * Custom hook to access the theme context
 * 
 * Provides a convenient way for components to access theme state and functions
 * 
 * @returns {Object} Theme context containing theme state and toggleTheme function
 * @throws {Error} If used outside of a ThemeProvider
 */
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}