import axios, { type AxiosInstance } from 'axios';
import { ApiConfig } from './api_config';

const getHeaders = () => {
    return {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    };
}

// for fetch method we need to pass the full URL
export const getData = async (endpoint: string, signal?: AbortSignal) => {
    const response = await fetch(endpoint,
        {
            method: 'GET',
            headers: getHeaders(),
            signal
        }
    )
    console.log('Data fetched successfully:', response);
    const data = await response.json();
    return data;
}

export const employeeApi = axios.create({
    baseURL: ApiConfig.getEmployeeManagementBaseUrl(),
    headers: getHeaders()
});

export const postData = async (
    api: AxiosInstance,
    endpoint: string,
    data: any,
    signal?: AbortSignal
) => {
    try {
        const response = await api.post(endpoint, data, { signal });
        console.log('Data posted successfully:', response);
        return response.data;
    }
    catch (error) {
        console.error('Error posting data:', error);
        throw error;
    }
    finally {
        console.log('POST request finished');
    }
}