import { useState, type FormEvent } from 'react'
import { ApiConfig } from './api_config'
import { employeeApi, postData } from './api'

function AddEmployee() {
  const [employeeName, setEmployeeName] = useState('')
  const [employeeSalary, setEmployeeSalary] = useState('')
  const [employeeDepartment, setEmployeeDepartment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [notification, setNotification] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const nameIsMissing = submitted && employeeName.trim() === ''
  const salaryIsMissing = submitted && employeeSalary.trim() === ''
  const departmentIsMissing = submitted && employeeDepartment.trim() === ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)

    if (
      !employeeName.trim() ||
      !employeeSalary.trim() ||
      !employeeDepartment.trim()
    ) {
      return
    }

    setNotification(null)
    const controller = new AbortController()
    const endpoint = ApiConfig.employeeManagementEndpoints.postData

    postData(employeeApi, endpoint, {
      employeeName: employeeName.trim(),
      employeeSalary: employeeSalary.trim(),
      department: employeeDepartment.trim()
    }, controller.signal).then((data) => {
      setNotification({
        type: 'success',
        message: 'Employee added successfully. Employee ID: ' + data.employeeId
      })
    }).catch((error: unknown) => {
      console.error('Error creating employee:', error)
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to add employee.'
      })
    })

  }

  return (
    <form className="form-content" onSubmit={handleSubmit} noValidate>
      {notification && (
        <div
          className={`form-notification ${notification.type}`}
          role={notification.type === 'error' ? 'alert' : 'status'}
        >
          {notification.message}
        </div>
      )}
      <p className="form-note">
        Enter the employee information below. All fields are required.
      </p>

      <div className="field">
        <label className="field-label" htmlFor="employee-name">Employee name</label>
        <input
          id="employee-name"
          className={`text-input${nameIsMissing ? ' invalid' : ''}`}
          type="text"
          required
          value={employeeName}
          placeholder="e.g. Jordan Lee"
          aria-invalid={nameIsMissing}
          onChange={(event) => setEmployeeName(event.target.value)}
        />
        {nameIsMissing && (
          <span className="validation-message">Employee name is required.</span>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="employee-salary">Employee salary</label>
        <div className={`input-with-prefix${salaryIsMissing ? ' invalid' : ''}`}>
          <span aria-hidden="true">$</span>
          <input
            id="employee-salary"
            type="number"
            step="any"
            required
            value={employeeSalary}
            placeholder="e.g. 65000"
            aria-invalid={salaryIsMissing}
            onChange={(event) => setEmployeeSalary(event.target.value)}
          />
        </div>
        {salaryIsMissing && (
          <span className="validation-message">Employee salary is required.</span>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="employee-department">Employee department</label>
        <input
          id="employee-department"
          className={`text-input${departmentIsMissing ? ' invalid' : ''}`}
          type="text"
          required
          value={employeeDepartment}
          placeholder="e.g. Customer success"
          aria-invalid={departmentIsMissing}
          onChange={(event) => setEmployeeDepartment(event.target.value)}
        />
        {departmentIsMissing && (
          <span className="validation-message">Employee department is required.</span>
        )}
      </div>

      <button className="submit-button" type="submit">Create employee</button>
    </form>
  )
}

export default AddEmployee
