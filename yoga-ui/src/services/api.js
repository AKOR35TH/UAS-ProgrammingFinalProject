// src/services/api.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001', // json-server
    timeout: 5000,
});

export default api;