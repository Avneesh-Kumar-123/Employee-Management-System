import { useEffect, useMemo, useState } from 'react'
import { Users, Search, Plus, Pencil, Trash2, X, BriefcaseBusiness, IndianRupee, Building2 } from 'lucide-react'

const API = 'http://localhost:8080/api/employees'
const emptyForm = { firstName: '', lastName: '', email: '', department: '', designation: '', salary: '' }

export default function App() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadEmployees(term = search) {
    setLoading(true)
    setError('')
    try {
      const url = term.trim() ? `${API}?search=${encodeURIComponent(term.trim())}` : API
      const response = await fetch(url)
      if (!response.ok) throw new Error('Could not load employees. Is the Spring Boot backend running?')
      setEmployees(await response.json())
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadEmployees('') }, [])

  const departments = useMemo(() => new Set(employees.map(e => e.department)).size, [employees])
  const payroll = useMemo(() => employees.reduce((sum, e) => sum + Number(e.salary || 0), 0), [employees])

  function openAdd() { setEditingId(null); setForm(emptyForm); setShowForm(true) }
  function openEdit(employee) {
    setEditingId(employee.id)
    setForm({ ...employee, salary: String(employee.salary) })
    setShowForm(true)
  }

  async function saveEmployee(event) {
    event.preventDefault()
    setError('')
    const payload = { ...form, salary: Number(form.salary) }
    try {
      const response = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.message || 'Unable to save employee.')
      }
      setShowForm(false)
      setForm(emptyForm)
      await loadEmployees()
    } catch (e) { setError(e.message) }
  }

  async function deleteEmployee(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) return
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Unable to delete employee.')
      await loadEmployees()
    } catch (e) { setError(e.message) }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Users size={22}/></div><span>PeopleDesk</span></div>
      <div className="nav-label">WORKSPACE</div>
      <div className="nav-item active"><Users size={18}/> Employees</div>
      <div className="sidebar-bottom"><div className="avatar">AD</div><div><strong>Admin User</strong><small>Administrator</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><span>Workspace <b>/</b> Employees</span><div className="top-avatar">AD</div></header>
      <section className="content">
        <div className="heading-row"><div><p className="eyebrow">PEOPLE OPERATIONS</p><h1>Employees</h1><p className="subheading">Manage your team members and their information.</p></div><button className="primary" onClick={openAdd}><Plus size={18}/> Add employee</button></div>
        {error && <div className="error">{error}</div>}
        <div className="stats">
          <div className="stat-card"><div className="stat-icon blue"><Users size={20}/></div><span>Total employees</span><strong>{employees.length}</strong><small>Currently listed</small></div>
          <div className="stat-card"><div className="stat-icon purple"><Building2 size={20}/></div><span>Departments</span><strong>{departments}</strong><small>Across the organization</small></div>
          <div className="stat-card"><div className="stat-icon green"><IndianRupee size={20}/></div><span>Monthly payroll</span><strong>₹{payroll.toLocaleString('en-IN')}</strong><small>Based on listed salaries</small></div>
        </div>
        <section className="panel">
          <div className="panel-heading"><div><h2>All employees</h2><p>View and manage employee records</p></div><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && loadEmployees()} placeholder="Search employees..."/><button onClick={() => loadEmployees()}>Search</button></div></div>
          <div className="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>EMAIL</th><th>SALARY</th><th>ACTIONS</th></tr></thead><tbody>
            {loading ? <tr><td colSpan="6" className="empty">Loading employees...</td></tr> : employees.length === 0 ? <tr><td colSpan="6" className="empty">No employees found. Add your first employee.</td></tr> : employees.map(e => <tr key={e.id}><td><div className="person"><div className="person-avatar">{e.firstName?.[0]}{e.lastName?.[0]}</div><strong>{e.firstName} {e.lastName}</strong></div></td><td><span className="department">{e.department}</span></td><td>{e.designation}</td><td className="muted">{e.email}</td><td>₹{Number(e.salary).toLocaleString('en-IN')}</td><td><div className="actions"><button title="Edit" onClick={() => openEdit(e)}><Pencil size={16}/></button><button title="Delete" className="delete" onClick={() => deleteEmployee(e.id)}><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>
          <div className="table-footer">Showing {employees.length} employee{employees.length === 1 ? '' : 's'}</div>
        </section>
        <footer>PeopleDesk · Employee Management System</footer>
      </section>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setShowForm(false)}><div className="modal"><div className="modal-head"><div><h2>{editingId ? 'Edit employee' : 'Add employee'}</h2><p>Enter the employee details below.</p></div><button className="close" onClick={() => setShowForm(false)}><X/></button></div>
      <form onSubmit={saveEmployee}><div className="form-grid">
        <label>First name<input required value={form.firstName} onChange={e => setForm({...form, firstName:e.target.value})}/></label>
        <label>Last name<input required value={form.lastName} onChange={e => setForm({...form, lastName:e.target.value})}/></label>
        <label className="full">Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/></label>
        <label>Department<input required value={form.department} onChange={e => setForm({...form, department:e.target.value})} placeholder="Engineering"/></label>
        <label>Designation<input required value={form.designation} onChange={e => setForm({...form, designation:e.target.value})} placeholder="Software Engineer"/></label>
        <label className="full">Monthly salary (₹)<input required min="0" type="number" value={form.salary} onChange={e => setForm({...form, salary:e.target.value})}/></label>
      </div><div className="modal-actions"><button type="button" className="secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="primary" type="submit">{editingId ? 'Save changes' : 'Create employee'}</button></div></form>
    </div></div>}
  </div>
}
