import { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import TransactionsPage from './pages/TransactionsPage'
import BudgetsPage from './pages/BudgetsPage'
import CategoriesPage from './pages/CategoriesPage'
import ReportsPage from './pages/ReportsPage'
import './App.css'

function getPage() {
  const route = window.location.hash.replace('#', '')
  if (['/dashboard', '/transactions', '/budgets', '/categories', '/reports'].includes(route)) return route.slice(1)
  return route === '/register' ? 'register' : 'login'
}

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const handleHashChange = () => setPage(getPage())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = (nextPage) => {
    window.location.hash = nextPage === 'login' ? '#/login'
      : nextPage === 'register' ? '#/register'
      : `#/${nextPage}`
  }

  if (page === 'register') return <RegisterPage onNavigate={navigate} />
  if (page === 'login') return <LoginPage onNavigate={navigate} />

  if (!localStorage.getItem('authToken')) {
    window.location.hash = '#/login'
    return null
  }

  if (page === 'transactions') return <TransactionsPage onNavigate={navigate} />
  if (page === 'budgets') return <BudgetsPage onNavigate={navigate} />
  if (page === 'categories') return <CategoriesPage onNavigate={navigate} />
  if (page === 'reports') return <ReportsPage onNavigate={navigate} />
  return <DashboardPage onNavigate={navigate} />
}

export default App
