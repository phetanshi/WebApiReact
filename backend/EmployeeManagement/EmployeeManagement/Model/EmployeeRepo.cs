
namespace EmployeeManagement.Model
{
    public class EmployeeRepo
    {
        private readonly EmployeeDbContext _dbContext;

        public EmployeeRepo(EmployeeDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public List<Employee> GetEmployee()
        {
            return _dbContext.Employees.ToList();
        }

        public Employee GetEmployee(int employeeId)
        {
            return _dbContext.Employees.FirstOrDefault(e => e.EmployeeId == employeeId) ?? new Employee();
        }

        public Employee SaveEmployee(Employee employee)
        {
            _dbContext.Employees.Add(employee);
            _dbContext.SaveChanges();
            return employee;
        }

        public Employee UpdateEmployee(Employee employee)
        {
            if (employee.EmployeeId <= 0)
            {
                throw new ArgumentException("Employee ID must be greater than zero.");
            }

            var existingEmployee = _dbContext.Employees.FirstOrDefault(e => e.EmployeeId == employee.EmployeeId);
            if (existingEmployee == null)
            {
                throw new InvalidOperationException($"Employee with ID {employee.EmployeeId} not found.");
            }
            existingEmployee.EmployeeName = employee.EmployeeName;
            existingEmployee.EmployeeSalary = employee.EmployeeSalary;
            existingEmployee.Department = employee.Department;
            _dbContext.SaveChanges();

            return existingEmployee;
        }

        public bool DeleteEmployee(int employeeId)
        {
            var employeeToDelete = _dbContext.Employees.FirstOrDefault(e => e.EmployeeId == employeeId);
            if (employeeToDelete == null)
            {
                throw new InvalidOperationException($"Employee with ID {employeeId} not found.");
            }

            _dbContext.Employees.Remove(employeeToDelete);
            return _dbContext.SaveChanges() > 0;
        }
    }
}