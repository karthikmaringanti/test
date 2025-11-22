import { useState } from 'react'

export default function Appointment() {
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '', service: 'Dine-In' })
  const [submitted, setSubmitted] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.date || !form.time) return alert('Please fill all required fields.')
    setSubmitted(true)
  }

  return (
    <section className="container">
      <h1>Book an Appointment</h1>
      {submitted ? (
        <div className="card">
          <p>
            Thanks, {form.name}! Your {form.service} reservation is set for {form.date} at {form.time}. We will
            confirm via {form.email}.
          </p>
        </div>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} required />
          </label>
          <label>
            Date
            <input name="date" type="date" value={form.date} onChange={onChange} required />
          </label>
          <label>
            Time
            <input name="time" type="time" value={form.time} onChange={onChange} required />
          </label>
          <label>
            Service
            <select name="service" value={form.service} onChange={onChange}>
              <option>Dine-In</option>
              <option>Takeaway</option>
              <option>Catering</option>
            </select>
          </label>
          <button className="btn primary" type="submit">Book</button>
        </form>
      )}
    </section>
  )
}