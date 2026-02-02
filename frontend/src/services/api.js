import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  registerPatient: (data) => api.post('/auth/register/patient', data),
  registerDoctor: (data) => api.post('/auth/register/doctor', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

// Doctor API
export const doctorAPI = {
  getAllDoctors: () => api.get('/doctors'),
  getPendingDoctors: () => api.get('/doctors/pending'),
  approveDoctor: (id, action) => api.put(`/doctors/${id}/approve`, { action }),
  getDoctorProfile: () => api.get('/doctors/profile'),
  updateAvailability: (availability) => api.put('/doctors/availability', { availability })
};

// Appointment API
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/appointments', data),
  getPatientAppointments: () => api.get('/appointments/patient'),
  getDoctorAppointments: () => api.get('/appointments/doctor'),
  updateAppointmentStatus: (id, status) => api.put(`/appointments/${id}/status`, { status }),
  getAllAppointments: () => api.get('/appointments/all'),
  getAppointmentStats: () => api.get('/appointments/stats')
};

// Admin API
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/stats'),
  getAllPatients: () => api.get('/admin/patients'),
  getAllDoctors: () => api.get('/admin/doctors')
};

export default api;


