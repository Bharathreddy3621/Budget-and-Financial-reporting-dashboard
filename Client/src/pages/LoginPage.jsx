import { useState } from 'react'
import AuthField from '../components/auth/AuthField'
import AuthLayout from '../components/auth/AuthLayout'
import { login } from '../services/authService'

function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setStatus(null)

    try {
      const data = await login(email, password)
      localStorage.setItem('authToken', data.token)
      setStatus({ type: 'success', text: data.message })
    } catch (error) {
      setStatus({ type: 'error', text: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your budget dashboard.">
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
        {status && (
          <p className={`auth-message ${status.type === 'error' ? 'error' : ''}`}>
            {status.text}
          </p>
        )}
        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="auth-switch">
        Don't have an account?{' '}
        <button className="link-button" type="button" onClick={() => onNavigate('register')}>
          Register
        </button>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
