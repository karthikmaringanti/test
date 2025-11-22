export default function Home() {
  return (
    <section className="container">
      <div className="hero">
        <h1>Welcome to Foodies</h1>
        <p>Fresh, flavorful dishes crafted with passion.</p>
        <div className="cta">
          <a className="btn primary" href="/menu">View Menu</a>
          <a className="btn" href="/contact">Reserve a Table</a>
        </div>
      </div>
      <div className="grid">
        <div className="card"><h3>Signature Pizza</h3><p>Stone-baked with fresh mozzarella.</p></div>
        <div className="card"><h3>Thai Green Curry</h3><p>Spicy, creamy, and aromatic.</p></div>
        <div className="card"><h3>Chocolate Lava Cake</h3><p>Decadent dessert with molten center.</p></div>
      </div>
    </section>
  )
}