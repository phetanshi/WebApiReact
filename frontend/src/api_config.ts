export class ApiConfig {
    private static readonly employeeManagementBaseUrl: string = 'https://localhost:7132';

    public static getEmployeeManagementBaseUrl(): string {
        return this.employeeManagementBaseUrl;
    }

    public static readonly employeeManagementEndpoints = {
        getData: `/Employee/{employeeId}`,
        postData: `/Employee`
    };
}