const API_ROOT = '/auth'

async function readResponse(response) {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.detail || 'Request failed')
  }
  return data
}

export async function login(email, password) {
  const body = new URLSearchParams({ username: email, password })
  const response = await fetch(`${API_ROOT}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })
  return readResponse(response)
}

export async function register({ id, name, email, password }) {
  const response = await fetch(`${API_ROOT}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id,
      name,
      email,
      password_hash: password,
    }),
  })
  return readResponse(response)
}
