import AppLayout from '../components/AppLayout'

function DashboardPage({ onNavigate }) {
  return (
    <AppLayout page="dashboard" onNavigate={onNavigate}>
      <h1>Dashboard</h1>
      <p>Use the menu to view and add budget data.</p>
      <div className="page-links">
        <button type="button" onClick={() => onNavigate('transactions')}>Transactions</button>
        <button type="button" onClick={() => onNavigate('budgets')}>Budgets</button>
        <button type="button" onClick={() => onNavigate('categories')}>Categories</button>
        <button type="button" onClick={() => onNavigate('reports')}>Reports</button>
      </div>
    </AppLayout>
  )
}

export default DashboardPage
