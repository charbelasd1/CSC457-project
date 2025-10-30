/**
 * Import necessary dependencies
 * - useState: For managing form state and validation errors
 * - useDispatch/useSelector: Redux hooks for dispatching actions and accessing store state
 * - useNavigate: React Router hook for programmatic navigation
 * - createProduct: Redux async thunk for product creation API call
 */
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createProduct } from '../features/products/productsSlice.js'

/**
 * ProductCreate Component
 * 
 * A form component that allows users to create new products.
 * Uses Redux for state management and API integration.
 * 
 * @returns {JSX.Element} The product creation form
 */
export default function ProductCreate() {
  // Redux and routing hooks
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { status, error } = useSelector(s => s.products) // Get loading status and error state from Redux

  // Form state with default values
  const [form, setForm] = useState({
    name: '',
    price: '',
    inStock: true, // Default to in stock
    category: '',
    tags: '',
    image: '',
    brand: ''
  })
  // Validation errors state
  const [errors, setErrors] = useState({})

  /**
   * Validates form input values
   * 
   * @param {Object} values - The form values to validate
   * @returns {Object} An object containing validation errors (if any)
   */
  function validate(values) {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required'
    if (values.price === '' || isNaN(Number(values.price))) e.price = 'Price must be a number'
    if (!values.category.trim()) e.category = 'Category is required'
    // image & brand optional
    return e
  }

  /**
   * Handles form input changes
   * Special handling for checkbox inputs vs text inputs
   * 
   * @param {Event} ev - The change event
   */
  function handleChange(ev) {
    const { name, value, type, checked } = ev.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  /**
   * Handles form submission
   * Validates input, formats data, and dispatches the createProduct action
   * Navigates to products list on success
   * 
   * @param {Event} ev - The submit event
   */
  async function handleSubmit(ev) {
    ev.preventDefault()
    // Validate form and return early if there are errors
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) return

    // Format the payload for API submission
    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      inStock: Boolean(form.inStock),
      category: form.category.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean), // Convert comma-separated string to array
      image: form.image.trim() || undefined, // Use undefined for empty optional fields
      brand: form.brand.trim() || undefined
    }

    // Dispatch the action and navigate on success
    const res = await dispatch(createProduct(payload))
    if (!res.error) navigate('/products')
  }

  /**
   * Render the product creation form
   * The form includes fields for all product properties with validation
   */
  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Add Product</h2>
        {/* Form with validation disabled to handle custom validation */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Product name field - required */}
          <label className="label" htmlFor="name">Name</label>
          <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
          {errors.name && <div className="error">{errors.name}</div>}

          {/* Price and stock status in a row layout */}
          <div className="row" style={{marginTop:12}}>
            <div>
              <label className="label" htmlFor="price">Price</label>
              <input id="price" name="price" className="input" value={form.price} onChange={handleChange} />
              {errors.price && <div className="error">{errors.price}</div>}
            </div>
            <div style={{display:'flex', alignItems:'flex-end'}}>
              <label className="label" style={{marginRight:8}}>In Stock</label>
              <input type="checkbox" name="inStock" checked={form.inStock} onChange={handleChange} />
            </div>
          </div>

          {/* Category field - required */}
          <label className="label" htmlFor="category" style={{marginTop:12}}>Category</label>
          <input id="category" name="category" className="input" value={form.category} onChange={handleChange} />
          {errors.category && <div className="error">{errors.category}</div>}

          {/* Optional brand field */}
          <label className="label" htmlFor="brand" style={{marginTop:12}}>Brand (optional)</label>
          <input id="brand" name="brand" className="input" value={form.brand} onChange={handleChange} />

          {/* Optional image URL field with help text */}
          <label className="label" htmlFor="image" style={{marginTop:12}}>Image URL (optional)</label>
          <input id="image" name="image" className="input" value={form.image} onChange={handleChange} />
          <div className="help">Paste a direct link to the product image.</div>

          {/* Tags field with help text */}
          <label className="label" htmlFor="tags" style={{marginTop:12}}>Tags (comma separated)</label>
          <input id="tags" name="tags" className="input" value={form.tags} onChange={handleChange} />
          <div className="help">Example: fresh, organic</div>

          {/* Submit button with loading state */}
          <div style={{marginTop:16, display:'flex', gap:8}}>
            <button className="btn btn-primary" type="submit" disabled={status==='loading'}>
              {status==='loading' ? 'Saving...' : 'Save'}
            </button>
          </div>
          {/* Display API errors if any */}
          {error && <div className="error" style={{marginTop:8}}>{error}</div>}
        </form>
      </div>
    </div>
  )
}
