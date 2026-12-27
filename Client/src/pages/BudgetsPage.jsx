import { useEffect, useState } from 'react'
import AppLayout from '../components/AppLayout'
import { apiDelete, apiGet, apiPost, apiPut } from '../services/apiService'

function BudgetsPage({ onNavigate }) {
  const [budgets, setBudgets] = useState([])
  const [form, setForm] = useState({ category_id: '', year: '', month: '', planned_amount: '' })
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setBudgets(await apiGet('/budgets/list'))
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [])
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  const addBudget = async (event) => {
    event.preventDefault()
    try {
      await apiPost('/budgets/create', {
        user_id: 0,
        category_id: Number(form.category_id),
        year: Number(form.year),
        month: Number(form.month),
        planned_amount: Number(form.planned_amount),
      })
      setForm({ category_id: '', year: '', month: '', planned_amount: '' })
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const editBudget = async (budget) => {
    const categoryId = window.prompt('Category ID', budget.category_id)
    const year = window.prompt('Year', budget.year)
    const month = window.prompt('Month', budget.month)
    const plannedAmount = window.prompt('Planned amount', budget.planned_amount)

    if (categoryId === null || year === null || month === null || plannedAmount === null) return

    try {
      await apiPut(`/budgets/${budget.id}`, {
        user_id: 0,
        category_id: Number(categoryId),
        year: Number(year),
        month: Number(month),
        planned_amount: Number(plannedAmount),
      })
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const deleteBudget = async (budget) => {
    if (!window.confirm('Delete this budget?')) return

    try {
      await apiDelete(`/budgets/${budget.id}`)
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <AppLayout page="budgets" onNavigate={onNavigate}>
      <h1>Budgets</h1>
      {error && <p className="page-error">{error}</p>}
      <form className="simple-form" onSubmit={addBudget}>
        <input name="category_id" type="number" value={form.category_id} onChange={change} placeholder="Category ID" required />
        <input name="year" type="number" value={form.year} onChange={change} placeholder="Year" required />
        <input name="month" type="number" min="1" max="12" value={form.month} onChange={change} placeholder="Month" required />
        <input name="planned_amount" type="number" step="0.01" value={form.planned_amount} onChange={change} placeholder="Planned amount" required />
        <button type="submit">Add</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Category</th><th>Period</th><th>Planned</th><th>Actions</th></tr></thead>
        <tbody>
          {budgets.map((budget) => (
            <tr key={budget.id}>
              <td>{budget.id}</td><td>{budget.category_id}</td>
              <td>{budget.year}-{budget.month}</td><td>{budget.planned_amount}</td>
              <td>
                <button type="button" onClick={() => editBudget(budget)}>Edit</button>{' '}
                <button type="button" onClick={() => deleteBudget(budget)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  )
}

export default BudgetsPage
