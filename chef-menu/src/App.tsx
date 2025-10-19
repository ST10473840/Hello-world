import { useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

type Course = 'Starter' | 'Main' | 'Dessert'

type MenuItem = {
  id: string
  name: string
  description: string
  course: Course
  price: number
}

const COURSES: Course[] = ['Starter', 'Main', 'Dessert']

function HomeScreen() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [course, setCourse] = useState<Course>('Starter')
  const [price, setPrice] = useState('')
  const [error, setError] = useState<string | null>(null)

  const totalItems = menuItems.length

  function handleAddAllDemoItems() {
    // Only for Part 2: allow adding all demo items quickly
    const demo: Array<Omit<MenuItem, 'id'>> = [
      { name: 'Bruschetta', description: 'Tomato, basil on toasted bread', course: 'Starter', price: 65 },
      { name: 'Grilled Chicken', description: 'Served with seasonal veggies', course: 'Main', price: 145 },
      { name: 'Chocolate Mousse', description: 'Rich dark chocolate dessert', course: 'Dessert', price: 75 },
    ]
    setMenuItems(current => [
      ...current,
      ...demo.map(item => ({ ...item, id: crypto.randomUUID() })),
    ])
  }

  function resetForm() {
    setName('')
    setDescription('')
    setCourse('Starter')
    setPrice('')
    setError(null)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const parsedPrice = Number(price)
    if (!name.trim()) return setError('Please enter a dish name')
    if (!description.trim()) return setError('Please enter a description')
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      return setError('Please enter a valid price greater than 0')
    }
    const newItem: MenuItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      course,
      price: parsedPrice,
    }
    setMenuItems(current => [...current, newItem])
    resetForm()
  }

  const groupedByCourse = useMemo(() => {
    const groups: Record<Course, MenuItem[]> = {
      Starter: [],
      Main: [],
      Dessert: [],
    }
    for (const item of menuItems) groups[item.course].push(item)
    return groups
  }, [menuItems])

  return (
    <div className="container">
      <header className="header">
        <h1>Chef Menu Builder</h1>
        <p className="subtitle">Create a simple restaurant menu</p>
        <div className="total">Total items: {totalItems}</div>
      </header>

      <section className="card form-card">
        <h2>Add menu item</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Dish name</span>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Grilled Salmon"
              required
            />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Short tasty description"
              rows={3}
              required
            />
          </label>
          <label className="field">
            <span>Course</span>
            <select value={course} onChange={e => setCourse(e.target.value as Course)}>
              {COURSES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Price (R)</span>
            <input
              value={price}
              onChange={e => setPrice(e.target.value)}
              inputMode="decimal"
              placeholder="e.g. 89.99"
              required
            />
          </label>
          {error && <div className="error" role="alert">{error}</div>}
          <div className="actions">
            <button type="submit" className="btn primary">Add item</button>
            <button type="button" className="btn ghost" onClick={resetForm}>Reset</button>
            <button type="button" className="btn outline" onClick={handleAddAllDemoItems}>Add demo menu</button>
          </div>
        </form>
      </section>

      <section className="menu-section">
        {(['Starter', 'Main', 'Dessert'] as Course[]).map(section => (
          <div key={section} className="card menu-card">
            <h3>{section}</h3>
            {groupedByCourse[section].length === 0 ? (
              <p className="muted">No items yet.</p>
            ) : (
              <ul className="menu-list">
                {groupedByCourse[section].map(item => (
                  <li key={item.id} className="menu-item">
                    <div className="menu-item-header">
                      <span className="menu-name">{item.name}</span>
                      <span className="menu-price">R{item.price.toFixed(2)}</span>
                    </div>
                    <div className="menu-desc">{item.description}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <footer className="footer">
        <NavLink to="/about" className={({ isActive }) => isActive ? 'link active' : 'link'}>About</NavLink>
      </footer>
    </div>
  )
}

function AboutScreen() {
  return (
    <div className="container">
      <header className="header">
        <h1>About</h1>
        <p className="subtitle">This app lets a chef capture menu items, grouped by course. Data is in-memory only.</p>
        <Link to="/" className="link">← Back to Home</Link>
      </header>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/about" element={<AboutScreen />} />
    </Routes>
  )
}
