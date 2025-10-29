import { useState } from 'react'

export default function Notification() {
  const [messages, setMessages] = useState([])

  const pushMessage = (type) => {
    const text = type === 'success' ? 'Order confirmed! See you soon.' : 'Kitchen is busy. Expect slight delays.'
    setMessages((prev) => [...prev, { id: Date.now(), type, text }])
  }

  const clear = () => setMessages([])

  return (
    <section className="container">
      <h1>Notifications</h1>
      <div style={{ display:'flex', gap:10, marginBottom:12 }}>
        <button className="btn primary" onClick={() => pushMessage('success')}>Show Success</button>
        <button className="btn" onClick={() => pushMessage('info')}>Show Info</button>
        <button className="btn" onClick={clear}>Clear</button>
      </div>
      <ul style={{ listStyle:'none', padding:0, margin:0 }}>
        {messages.map((m) => (
          <li key={m.id} className="card" style={{ borderLeft: `6px solid ${m.type==='success'?'#2ecc71':'#3498db'}` }}>
            <strong style={{ textTransform:'capitalize' }}>{m.type}</strong>: {m.text}
          </li>
        ))}
      </ul>
    </section>
  )
}