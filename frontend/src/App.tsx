import { useState } from 'react'
import AddEmployee from './AddEmployee'
import ViewEmployeeDetails from './ViewEmployeeDetails'
import './App.css'

function App() {
  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <main className="app-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">E</div>
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>Employee workspace</h1>
          <p className="page-intro">Look up employee details or add someone new.</p>
        </div>
      </header>

      <section className="workspace-card" aria-label="Employee management">
        <div className="card-heading">
          <div>
            <p className="eyebrow">EMPLOYEE RECORDS</p>
            <h2>{showAddForm ? 'Create an employee' : 'Find an employee'}</h2>
          </div>
          <span className="record-icon" aria-hidden="true">✦</span>
        </div>

        <div className="mode-switch" role="tablist" aria-label="Employee actions">
          <button
            type="button"
            role="tab"
            aria-selected={!showAddForm}
            className={!showAddForm ? 'mode-tab active' : 'mode-tab'}
            onClick={() => setShowAddForm(false)}
          >
            View details
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={showAddForm}
            className={showAddForm ? 'mode-tab active' : 'mode-tab'}
            onClick={() => setShowAddForm(true)}
          >
            Add employee
          </button>
        </div>

        {showAddForm ? <AddEmployee /> : <ViewEmployeeDetails />}
      </section>

      <p className="page-footer">Employee workspace</p>
    </main>
  )
}

export default App
