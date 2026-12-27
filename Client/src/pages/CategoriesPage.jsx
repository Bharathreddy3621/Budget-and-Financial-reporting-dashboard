import { useEffect, useState } from 'react'
import AppLayout from '../components/AppLayout'
import { apiGet, apiPost } from '../services/apiService'

function CategoriesPage({ onNavigate }) {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setCategories(await apiGet('/categories/list'))
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [])

  const addCategory = async (event) => {
    event.preventDefault()
    try {
      await apiPost('/categories/create', { user_id: 0, name })
      setName('')
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <AppLayout page="categories" onNavigate={onNavigate}>
      <h1>Categories</h1>
      {error && <p className="page-error">{error}</p>}
      <form className="simple-form" onSubmit={addCategory}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Category name" required />
        <button type="submit">Add</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Name</th></tr></thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.id}><td>{category.id}</td><td>{category.name}</td></tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  )
}

export default CategoriesPage
