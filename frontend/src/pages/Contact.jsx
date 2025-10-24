import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', subject: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')

  function validate(values) {
    const e = {}
    if (!values.name.trim()) e.name = 'Name is required'
    if (!values.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Invalid email'
    if (!values.message.trim() || values.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  function handleChange(ev) {
    const { name, value } = ev.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setServerError('')
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length > 0) return

    try {
      setStatus('loading')
      const res = await fetch('http://localhost:4000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: form.subject.trim() || undefined
        })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Failed to send')
      setSent(true)
    } catch (err) {
      setServerError(err.message)
    } finally {
      setStatus('idle')
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Contact Us</h2>
        {sent ? (
          <p>Thanks, <strong>{form.name}</strong>! Your message has been sent ✅</p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
            {errors.name && <div className="error">{errors.name}</div>}

            <label className="label" htmlFor="email" style={{marginTop:12}}>Email</label>
            <input id="email" name="email" className="input" value={form.email} onChange={handleChange} />
            {errors.email && <div className="error">{errors.email}</div>}

            <label className="label" htmlFor="subject" style={{marginTop:12}}>Subject (optional)</label>
            <input id="subject" name="subject" className="input" value={form.subject} onChange={handleChange} />

            <label className="label" htmlFor="message" style={{marginTop:12}}>Message</label>
            <textarea id="message" name="message" className="textarea" rows="5" value={form.message} onChange={handleChange} />
            {errors.message && <div className="error">{errors.message}</div>}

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