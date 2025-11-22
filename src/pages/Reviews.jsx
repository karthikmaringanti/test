import { useState } from 'react'

export default function Reviews() {
  const [entries, setEntries] = useState([])
  const [text, setText] = useState('')
  const [rating, setRating] = useState(0)

  const canSubmit = text.trim().length > 0 && rating > 0

  const submit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    setEntries((prev) => [...prev, { id: Date.now(), text: text.trim(), rating }])
    setText('')
    setRating(0)
  }

  return (
    <section className="container">
      <h1>Reviews</h1>
      <form className="form" onSubmit={submit}>
        <label>
          Your review
          <textarea value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <label>
          Rating
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            <option value={0}>Select rating</option>
            {[1,2,3,4,5].map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </label>
        <button className="btn primary" type="submit" disabled={!canSubmit}>Submit Review</button>
      </form>

      <div className="grid" style={{ marginTop: 16 }}>
        {entries.map((e) => (
          <div key={e.id} className="card">
            <strong>{'⭐'.repeat(e.rating)} ({e.rating}/5)</strong>
            <p style={{ marginTop: 8 }}>{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}