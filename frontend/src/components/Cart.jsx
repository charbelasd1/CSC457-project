// Import React's useState hook for local component state management
import { useState } from 'react'
// Import custom hook from CartContext to access shopping cart functionality
import { useCart } from '../contexts/CartContext'

// Cart component - Handles shopping cart display and interactions
export default function Cart() {
  // Extract cart data and functions from the cart context
  const { items, itemCount, totalPrice, removeItem, updateQuantity, clearCart } = useCart()
  // Local state to track if cart panel is open or closed
  const [isOpen, setIsOpen] = useState(false)

  // Helper function to format prices in USD currency format
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  return (
    <>
      {/* Cart Button - Toggles cart visibility when clicked */}
      <button 
        className="cart-button"
        onClick={() => setIsOpen(true)}
        aria-label={`Shopping cart with ${itemCount} items`} // Accessibility label
      >
        {/* Shopping cart icon SVG */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L6 5H3m4 8v6a2 2 0 002 2h8a2 2 0 002-2v-6m-10 0h10"/>
        </svg>
        {/* Item count badge - Only shown when cart has items */}
        {itemCount > 0 && (
          <span className="cart-badge">{itemCount}</span>
        )}
      </button>

      {/* Cart Overlay - Conditionally rendered when cart is open */}
      {isOpen && (
        <div className="cart-overlay" onClick={() => setIsOpen(false)}>
          {/* Cart Panel - stopPropagation prevents clicks from closing the overlay */}
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            {/* Cart Header - Contains title and close button */}
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              {/* Close button with X icon */}
              <button 
                className="cart-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close cart" // Accessibility label
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Cart Content - Main container for cart items or empty state */}
            <div className="cart-content">
              {/* Conditional rendering based on cart state */}
              {items.length === 0 ? (
                // Empty cart state
                <div className="cart-empty">
                  {/* Empty cart icon */}
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L6 5H3m4 8v6a2 2 0 002 2h8a2 2 0 002-2v-6m-10 0h10"/>
                  </svg>
                  {/* Empty cart message */}
                  <p>Your cart is empty</p>
                  {/* Continue shopping button - closes the cart */}
                  <button className="btn btn-primary" onClick={() => setIsOpen(false)}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                // Cart has items
                <>
                  {/* Cart Items List */}
                  <div className="cart-items">
                    {/* Map through each item in the cart */}
                    {items.map((item) => (
                      <div key={item.id} className="cart-item">
                        {/* Product image */}
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="cart-item-image"
                        />
                        {/* Product details section */}
                        <div className="cart-item-details">
                          {/* Product name */}
                          <h3>{item.name}</h3>
                          {/* Formatted product price */}
                          <p className="cart-item-price">{formatPrice(item.price)}</p>
                          {/* Quantity adjustment controls */}
                          <div className="cart-item-controls">
                            {/* Decrease quantity button - disabled when quantity is 1 */}
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              -
                            </button>
                            {/* Current quantity display */}
                            <span className="quantity">{item.quantity}</span>
                            {/* Increase quantity button */}
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        {/* Remove item button */}
                        <button 
                          className="remove-btn"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          {/* Trash icon SVG */}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Cart Footer - Contains total price and action buttons */}
                  <div className="cart-footer">
                    {/* Total price display */}
                    <div className="cart-total">
                      <span>Total: {formatPrice(totalPrice)}</span>
                    </div>
                    <div className="cart-actions">
                      {/* Clear cart button - Removes all items from cart */}
                      <button 
                        className="btn btn-secondary"
                        onClick={clearCart}
                      >
                        Clear Cart
                      </button>
                      {/* Checkout button - Would implement payment processing */}
                      <button className="btn btn-primary">
                        Checkout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}