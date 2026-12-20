import { useState, useEffect } from 'react'
import { getData } from './api'
import { ApiConfig } from './api_config'

type Employee = {
  employeeId: string
  employeeName: string
  employeeSalary: string
  employeeDepartment: string
}

function ViewEmployeeDetails() {
  const [employeeId, setEmployeeId] = useState('')
  const [employee, setEmployee] = useState<Employee | null>(null)

  function handleEmployeeIdChange(value: string) {
    setEmployeeId(value)
    setEmployee(null)
  }

  function getEmployeeDetails(empId: string, controller: AbortController) {
    let endpoint = ApiConfig.employeeManagementEndpoints.getData.replace('{employeeId}', empId)
    endpoint = ApiConfig.getEmployeeManagementBaseUrl() + endpoint
    console.log('Fetching employee details from endpoint:', endpoint)
    getData(endpoint, controller.signal)
      .then((employeeData) => setEmployee(employeeData))
      .catch((error: unknown) => {
        if (!(error instanceof Error && error.name === 'AbortError')) {
          console.error('Failed to fetch employee details:', error)
        }
      })
  }

  useEffect(() => {
    const empId = employeeId.trim()
    if (!empId) {
      return
    }
    const controller = new AbortController()

    getEmployeeDetails(empId, controller)

    return () => {
      controller.abort()
    }
  }, [employeeId])

  return (
    <section className="form-content" aria-label="View employee details">
      <label className="field-label" htmlFor="lookup-employee-id">
        Employee ID
        <span className="field-hint">Enter an ID to look up a record</span>
      </label>
      <input
        id="lookup-employee-id"
        className="text-input"
        type="text"
        value={employeeId}
        placeholder="e.g. 1042"
        onChange={(event) => handleEmployeeIdChange(event.target.value)}
      />

      <div className="details-panel" aria-live="polite">
        <div className="details-heading">
          <div>
            <p className="eyebrow">EMPLOYEE PROFILE</p>
            <h3>Details</h3>
          </div>
          <span className="profile-badge" aria-hidden="true">ID</span>
        </div>
        {employee ? (
          <dl className="detail-list">
            <div className="detail-row">
              <dt>Employee ID</dt><dd>{employee.employeeId}</dd>
            </div>
            <div className="detail-row">
              <dt>Employee name</dt><dd>{employee.employeeName}</dd>
            </div>
            <div className="detail-row">
              <dt>Salary</dt><dd>{employee.employeeSalary}</dd>
            </div>
            <div className="detail-row">
              <dt>Department</dt><dd>{employee.employeeDepartment}</dd>
            </div>
          </dl>
        ) : (
          <p className="empty-state">Employee details will appear here after lookup.</p>
        )}
      </div>
    </section>
  )
}

export default ViewEmployeeDetails
