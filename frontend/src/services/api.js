import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Authorization': 'Basic ' + btoa('admin:admin123'),
    'Content-Type': 'application/json'
  }
});

export const getPatients = () => API.get('/patients');
export const getPatientById = (id) => API.get(`/patients/${id}`);
export const addPatient = (data) => API.post('/patients', data);
export const addHealthLog = (data) => API.post('/logs', data);
export const getLogsByPatient = (id) => API.get(`/logs/${id}`);

export default API;