// Import React hooks for state management and side effects
import { useEffect, useState } from 'react'
// Import the core context object from separate file
import { FavoritesContext } from './favoritesContextCore.js'

// FavoritesProvider component - Manages user's favorite products across the application
export function FavoritesProvider({ children }) {
  // State to store the list of favorite products
  const [favorites, setFavorites] = useState([])

  // Load favorites from localStorage when component mounts
  useEffect(() => {
    try {
      // Retrieve saved favorites from localStorage
      const saved = localStorage.getItem('ishtarie-favorites')
      // If favorites exist, parse and set them to state
      if (saved) setFavorites(JSON.parse(saved))
    } catch (e) {
      // Handle any errors during loading (e.g., invalid JSON)
      console.error('Failed to load favorites', e)
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('ishtarie-favorites', JSON.stringify(favorites))
  }, [favorites])

  // Toggle a product's favorite status (add if not in favorites, remove if already there)
  const toggleFavorite = (product) => {
    setFavorites(prev => {
      // Check if product already exists in favorites
      const exists = prev.some(p => p.id === product.id)
      // If exists, remove it by filtering out
      if (exists) return prev.filter(p => p.id !== product.id)
      // If doesn't exist, add it to favorites array
      return [...prev, product]
    })
  }

  // Check if a product is in favorites by its ID
  const isFavorite = (id) => favorites.some(p => p.id === id)
  // Remove a product from favorites by its ID
  const removeFavorite = (id) => setFavorites(prev => prev.filter(p => p.id !== id))

  // Create the context value object with state and functions
  const value = { favorites, toggleFavorite, isFavorite, removeFavorite }

  // Provide the favorites context to child components
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider