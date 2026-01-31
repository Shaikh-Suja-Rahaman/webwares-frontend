import axios from 'axios';

export const apiEvents = new EventTarget();

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => {
        // Notify about successful requests
        apiEvents.dispatchEvent(new CustomEvent('response', {
            detail: {
                status: response.status,
                url: response.config.url,
                method: response.config.method?.toUpperCase(),
                data: response.data,
                timestamp: new Date().toISOString()
            }
        }));
        return response;
    },
    (error) => {
        const detail = {
            isError: true,
            status: error.response?.status || 'Network Error',
            url: error.config?.url,
            method: error.config?.method?.toUpperCase(),
            data: error.response?.data || error.message,
            timestamp: new Date().toISOString()
        };
        apiEvents.dispatchEvent(new CustomEvent('response', { detail }));
        return Promise.reject(error);
    }
);

export default api;
