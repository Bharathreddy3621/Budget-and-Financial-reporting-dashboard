import { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import './App.css'

function getPage() {
  return window.location.hash === '#/register' ? 'register' : 'login'
}

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const handleHashChange = () => setPage(getPage())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = (nextPage) => {
    window.location.hash = nextPage === 'register' ? '#/register' : '#/login'
  }

  return page === 'register'
    ? <RegisterPage onNavigate={navigate} />
    : <LoginPage onNavigate={navigate} />
}

export default App
