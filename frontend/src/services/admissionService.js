import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const submitAdmission = (data) => API.post('/admission', data);
export const getAdmissions = () => API.get('/admission');
export const updateAdmissionStatus = (id, status) => API.patch(`/admission/${id}/status`, { status });
