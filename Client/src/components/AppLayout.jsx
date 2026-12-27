function AppLayout({ page, onNavigate, children }) {
  const links = [
    ['dashboard', 'Dashboard'],
    ['transactions', 'Transactions'],
    ['budgets', 'Budgets'],
    ['categories', 'Categories'],
    ['reports', 'Reports'],
  ]

  const logout = () => {
    localStorage.removeItem('authToken')
    onNavigate('login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2>Budget App</h2>
        <nav>
          {links.map(([route, label]) => (
            <button
              key={route}
              type="button"
              className={page === route ? 'active' : ''}
              onClick={() => onNavigate(route)}
            >
              {label}
            </button>
          ))}
        </nav>
        <button type="button" className="logout-button" onClick={logout}>Log out</button>
      </aside>
      <main className="app-main">
        {children}
      </main>
    </div>
  )
}

export default AppLayout
