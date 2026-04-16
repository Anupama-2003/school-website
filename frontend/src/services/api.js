import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const submitContact = (data) => API.post('/contact', data);
export const getContacts = (params) => API.get('/contact', { params });
export const updateContactStatus = (id, status) => API.patch(`/contact/${id}/status`, { status });
export const submitAdmission = (data) => API.post('/admission', data);
export const getAdmissions = () => API.get('/admission');
export const updateAdmissionStatus = (id, status) => API.patch(`/admission/${id}/status`, { status });
