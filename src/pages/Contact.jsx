import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return alert('Name and email are required.')
    setSubmitted(true)
  }

  return (
    <section className="container">
      <h1>Contact & Reservations</h1>
      {submitted ? (
        <p>Thanks, {form.name}! We will reach you at {form.email}.</p>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} />
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={onChange} />
          </label>
          <button className="btn primary" type="submit">Submit</button>
        </form>
      )}
    </section>
  )
}