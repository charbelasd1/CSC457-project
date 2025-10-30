// Import necessary React hooks for context, state management and side effects
import { createContext, useContext, useReducer, useEffect } from 'react'

// Create a context for cart functionality
const CartContext = createContext()

// Cart reducer to manage cart state through actions
function cartReducer(state, action) {
  switch (action.type) {
    // Add item to cart - increases quantity if item exists, adds new item if not
    case 'ADD_ITEM': {
      // Check if item already exists in cart
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        // If item exists, increment its quantity
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      
      // If item doesn't exist, add it with quantity 1
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      }
    }
    
    // Remove item completely from cart
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      }
    
    // Update quantity of specific item, remove if quantity becomes 0
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0) // Remove items with 0 quantity
      }
    
    // Empty the entire cart
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      }
    
    // Load cart data from external source (localStorage)
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload || []
      }
    
    // Return unchanged state for unknown actions
    default:
      return state
  }
}

// Initial cart state with empty items array
const initialState = {
  items: [],
  isOpen: false
}

// CartProvider component - provides cart functionality to the application
export function CartProvider({ children }) {
  // Set up reducer with initial state
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage when component mounts
  useEffect(() => {
    const savedCart = localStorage.getItem('techub-cart')
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        dispatch({ type: 'LOAD_CART', payload: cartData })
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('techub-cart', JSON.stringify(state.items))
  }, [state.items])

  // Cart action methods exposed through context
  
  // Add a product to the cart
  const addItem = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }

  // Remove a product from the cart by ID
  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
  }

  // Update quantity of a specific product
  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const toggleCart = () => {
    dispatch({ type: 'TOGGLE_CART' })
  }

  // Computed values
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)

  const value = {
    items: state.items,
    itemCount,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}