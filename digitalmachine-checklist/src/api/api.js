// javascript
import axios from 'axios';

const API = axios.create({
    baseURL: '/',
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('td_token');
    if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => Promise.reject(error));

export default API;
