import { useEffect, useState } from 'react'
import AppLayout from '../components/AppLayout'
import { apiDelete, apiGet, apiPatch, apiPost } from '../services/apiService'

function TransactionsPage({ onNavigate }) {
  const [transactions, setTransactions] = useState([])
  const [form, setForm] = useState({ category_id: '', amount: '', transaction_date: '', description: '' })
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setTransactions(await apiGet('/transactions/list'))
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [])

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  const addTransaction = async (event) => {
    event.preventDefault()
    try {
      await apiPost('/transactions/create', {
        user_id: 0,
        category_id: Number(form.category_id),
        amount: Number(form.amount),
        transaction_date: form.transaction_date,
        description: form.description,
      })
      setForm({ category_id: '', amount: '', transaction_date: '', description: '' })
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const editTransaction = async (transaction) => {
    const categoryId = window.prompt('Category ID', transaction.category_id)
    const amount = window.prompt('Amount', transaction.amount)
    const date = window.prompt('Date', transaction.date || transaction.transaction_date)
    const description = window.prompt('Description', transaction.description || '')

    if (categoryId === null || amount === null || date === null || description === null) return

    try {
      await apiPatch(`/transactions/${transaction.id}`, {
        user_id: 0,
        category_id: Number(categoryId),
        amount: Number(amount),
        transaction_date: date,
        description,
      })
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  const deleteTransaction = async (transaction) => {
    if (!window.confirm('Delete this transaction?')) return

    try {
      await apiDelete(`/transactions/${transaction.id}`)
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <AppLayout page="transactions" onNavigate={onNavigate}>
      <h1>Transactions</h1>
      {error && <p className="page-error">{error}</p>}
      <form className="simple-form" onSubmit={addTransaction}>
        <input name="category_id" type="number" value={form.category_id} onChange={change} placeholder="Category ID" required />
        <input name="amount" type="number" step="0.01" value={form.amount} onChange={change} placeholder="Amount" required />
        <input name="transaction_date" type="date" value={form.transaction_date} onChange={change} required />
        <input name="description" value={form.description} onChange={change} placeholder="Description" />
        <button type="submit">Add</button>
      </form>
      <table>
        <thead><tr><th>ID</th><th>Category</th><th>Amount</th><th>Date</th><th>Description</th><th>Actions</th></tr></thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td><td>{item.category_id}</td><td>{item.amount}</td>
              <td>{item.date || item.transaction_date}</td><td>{item.description}</td>
              <td>
                <button type="button" onClick={() => editTransaction(item)}>Edit</button>{' '}
                <button type="button" onClick={() => deleteTransaction(item)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppLayout>
  )
}

export default TransactionsPage
