import { useState } from 'react'

export default function Profile() {
  const [profile, setProfile] = useState({ name: 'Guest', email: 'guest@example.com' })
  const [name, setName] = useState(profile.name)

  const save = (e) => {
    e.preventDefault()
    setProfile((p) => ({ ...p, name }))
  }

  return (
    <section className="container">
      <h1>Profile</h1>
      <div className="card" style={{ marginBottom: 16 }}>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
      </div>

      <form className="form" onSubmit={save}>
        <label>
          Change name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button className="btn primary" type="submit">Save</button>
      </form>
    </section>
  )
}