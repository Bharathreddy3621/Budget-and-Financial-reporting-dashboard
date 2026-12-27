import { useState } from 'react'
import AppLayout from '../components/AppLayout'
import { apiGet } from '../services/apiService'

function ReportsPage({ onNavigate }) {
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [reportType, setReportType] = useState('actual')
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')

  const loadReport = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const path = reportType === 'monthly'
        ? `/reports/monthly_report?year=${year}&month=${month}`
        : `/reports/actual_vs_planned?year=${year}&month=${month}`
      setReport(await apiGet(path))
    } catch (e) {
      setReport(null)
      setError(e.message)
    }
  }

  return (
    <AppLayout page="reports" onNavigate={onNavigate}>
      <h1>Reports</h1>
      {error && <p className="page-error">{error}</p>}

      <form className="simple-form" onSubmit={loadReport}>
        <select value={reportType} onChange={(event) => setReportType(event.target.value)}>
          <option value="actual">Actual vs Planned</option>
          <option value="monthly">Monthly Report</option>
        </select>
        <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" required />
        <input type="number" min="1" max="12" value={month} onChange={(e) => setMonth(e.target.value)} placeholder="Month" required />
        <button type="submit">Show report</button>
      </form>

      {report && reportType === 'monthly' && (
        <table>
          <thead>
            <tr><th>Year</th><th>Month</th><th>Planned</th><th>Actual</th><th>Remaining</th><th>Transactions</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>{report.year}</td>
              <td>{report.month}</td>
              <td>{report.total_planned}</td>
              <td>{report.total_actual}</td>
              <td>{report.remaining}</td>
              <td>{report.transaction_count}</td>
            </tr>
          </tbody>
        </table>
      )}

      {report && reportType === 'actual' && (
        <>
          <p>Planned: {report.total_planned} | Actual: {report.total_actual} | Remaining: {report.total_remaining}</p>
          <table>
            <thead><tr><th>Category</th><th>Planned</th><th>Actual</th><th>Remaining</th></tr></thead>
            <tbody>
              {(report.categories || []).map((item) => (
                <tr key={item.category_id}>
                  <td>{item.category_name}</td><td>{item.planned_amount}</td>
                  <td>{item.actual_amount}</td><td>{item.remaining}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </AppLayout>
  )
}

export default ReportsPage
