import axios from 'axios';

const authUrl = process.env.REACT_APP_AUTH_URL || 'http://localhost:3001';
const patientUrl = process.env.REACT_APP_PATIENT_URL || 'http://localhost:3002';
const doctorUrl = process.env.REACT_APP_DOCTOR_URL || 'http://localhost:3003';
const appointmentUrl = process.env.REACT_APP_APPOINTMENT_URL || 'http://localhost:3004';

const withAuth = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

export const auth = {
  register: (data) => axios.post(`${authUrl}/api/auth/register`, data),
  login: (data) => axios.post(`${authUrl}/api/auth/login`, data)
};

export const patients = {
  list: () => axios.get(`${patientUrl}/patients`, { headers: withAuth() }),
  get: (id) => axios.get(`${patientUrl}/patients/${id}`, { headers: withAuth() }),
  create: (data) => axios.post(`${patientUrl}/patients`, data, { headers: withAuth() }),
  update: (id, data) => axios.put(`${patientUrl}/patients/${id}`, data, { headers: withAuth() }),
  delete: (id) => axios.delete(`${patientUrl}/patients/${id}`, { headers: withAuth() })
};

export const doctors = {
  list: () => axios.get(`${doctorUrl}/doctors`, { headers: withAuth() }),
  get: (id) => axios.get(`${doctorUrl}/doctors/${id}`, { headers: withAuth() }),
  create: (data) => axios.post(`${doctorUrl}/doctors`, data, { headers: withAuth() }),
  update: (id, data) => axios.put(`${doctorUrl}/doctors/${id}`, data, { headers: withAuth() }),
  delete: (id) => axios.delete(`${doctorUrl}/doctors/${id}`, { headers: withAuth() })
};

export const appointments = {
  list: () => axios.get(`${appointmentUrl}/appointments`, { headers: withAuth() }),
  create: (data) => axios.post(`${appointmentUrl}/appointments`, data, { headers: withAuth() }),
  delete: (id) => axios.delete(`${appointmentUrl}/appointments/${id}`, { headers: withAuth() })
};
