import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const submitContact = (data) => API.post('/contact', data);
export const submitAdmission = (data) => API.post('/admission', data);
