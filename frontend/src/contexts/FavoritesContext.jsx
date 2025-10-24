import { useEffect, useState } from 'react'
import { FavoritesContext } from './favoritesContextCore.js'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ishtarie-favorites')
      if (saved) setFavorites(JSON.parse(saved))
    } catch (e) {
      console.error('Failed to load favorites', e)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('ishtarie-favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (product) => {
    setFavorites(prev => {
      const exists = prev.some(p => p.id === product.id)
      if (exists) return prev.filter(p => p.id !== product.id)
      return [...prev, product]
    })
  }

  const isFavorite = (id) => favorites.some(p => p.id === id)
  const removeFavorite = (id) => setFavorites(prev => prev.filter(p => p.id !== id))

  const value = { favorites, toggleFavorite, isFavorite, removeFavorite }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider