

import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API });


export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data);


export const uploadDocument = (data, token) =>
  API.post('/documents/upload', data, { headers: { Authorization: `Bearer ${token}` } });

export const searchDocuments = (params, token) =>
  API.get('/documents/search', { params, headers: { Authorization: `Bearer ${token}` } });

export const updateDocument = (id, data, token) =>
  API.put(`/documents/update/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteDocument = (id, token) =>
  API.delete(`/documents/delete/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const transitionWorkflow = (data, token) =>
  API.post('/workflow/transition', data, { headers: { Authorization: `Bearer ${token}` } });

console.log(import.meta.env.VITE_API);
