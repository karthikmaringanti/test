const sampleMenu = [
  { name: 'Margherita Pizza', price: 9.99, desc: 'Tomato, mozzarella, basil' },
  { name: 'BBQ Chicken Pizza', price: 12.49, desc: 'BBQ sauce, chicken, onions' },
  { name: 'Caesar Salad', price: 7.5, desc: 'Romaine, parmesan, croutons' },
  { name: 'Pad Thai', price: 11.25, desc: 'Rice noodles, tamarind, peanuts' },
  { name: 'Lava Cake', price: 6.0, desc: 'Warm chocolate center' }
]

export default function Menu() {
  return (
    <section className="container">
      <h1>Menu</h1>
      <ul className="menu">
        {sampleMenu.map((item) => (
          <li key={item.name} className="menu-item">
            <div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
            <div className="price">${item.price.toFixed(2)}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}