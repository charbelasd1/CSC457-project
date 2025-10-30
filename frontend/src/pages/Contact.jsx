/**
 * Contact.jsx
 * 
 * This component implements a contact form that allows users to send messages
 * to the site administrators. It includes form validation, error handling,
 * and submission feedback.
 */
import { useState } from 'react'

export default function Contact() {
  // Form state management
  const [form, setForm] = useState({ name: '', email: '', message: '', subject: '' })
  const [errors, setErrors] = useState({})  // Validation errors
  const [sent, setSent] = useState(false)   // Success state
  const [status, setStatus] = useState('idle')  // Loading state
  const [serverError, setServerError] = useState('') // Backend error messages

  /**
   * Validates form input values
   * @param {Object} values - The form values to validate
   * @returns {Object} - Object containing validation errors (if any)
   */
  function validate(values) {
    const e = {}
    // Check for empty name
    if (!values.name.trim()) e.name = 'Name is required'
    // Check for valid email
    if (!values.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Invalid email'
    // Ensure message has minimum length
    if (!values.message.trim() || values.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  /**
   * Handles input field changes
   * @param {Event} ev - The change event
   */
  function handleChange(ev) {
    const { name, value } = ev.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  /**
   * Handles form submission
   * @param {Event} ev - The submit event
   */
  async function handleSubmit(ev) {
    ev.preventDefault()
    setServerError('') // Clear any previous server errors
    
    // Validate form and show errors if any
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) return // Stop if validation fails

    try {
      // Set loading state
      setStatus('loading')
      
      // Send data to backend API
      const res = await fetch('http://localhost:4000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: form.subject.trim() || undefined // Only send subject if not empty
        })
      })
      
      const data = await res.json()
      
      // Handle error response from server
      if (!res.ok) throw new Error(data?.error || 'Failed to send')
      
      // Show success message
      setSent(true)
    } catch (err) {
      // Display error message
      setServerError(err.message)
    } finally {
      // Reset loading state
      setStatus('idle')
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Contact Us</h2>
        {/* Show success message or form based on submission status */}
        {sent ? (
          <p>Thanks, <strong>{form.name}</strong>! Your message has been sent ✅</p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Name field */}
            <label className="label" htmlFor="name">Name</label>
            <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
            {errors.name && <div className="error">{errors.name}</div>}

            {/* Email field */}
            <label className="label" htmlFor="email" style={{marginTop:12}}>Email</label>
            <input id="email" name="email" className="input" value={form.email} onChange={handleChange} />
            {errors.email && <div className="error">{errors.email}</div>}

            {/* Subject field (optional) */}
            <label className="label" htmlFor="subject" style={{marginTop:12}}>Subject (optional)</label>
            <input id="subject" name="subject" className="input" value={form.subject} onChange={handleChange} />

            {/* Message field */}
            <label className="label" htmlFor="message" style={{marginTop:12}}>Message</label>
            <textarea id="message" name="message" className="textarea" rows="5" value={form.message} onChange={handleChange} />
            {errors.message && <div className="error">{errors.message}</div>}

            {/* Submit button and error display */}
            <div style={{marginTop:16, display:'flex', gap:8, alignItems:'center'}}>
              <button className="btn btn-primary" type="submit" disabled={status==='loading'}>
                {status==='loading' ? 'Sending...' : 'Send'}
              </button>
              {serverError && <span className="error">{serverError}</span>}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}