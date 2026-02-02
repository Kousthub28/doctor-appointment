import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { setAuth } from '../utils/auth';

/**
 * Login Page Component
 * Separate login forms for Patient, Doctor, and Admin
 */
const Login = () => {
  const [role, setRole] = useState('patient');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validate form
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role
      });

      if (response.data && response.data.token && response.data.user) {
        setAuth(response.data.token, response.data.user);

        // Redirect based on role
        if (response.data.user.role === 'patient') {
          navigate('/patient/dashboard');
        } else if (response.data.user.role === 'doctor') {
          navigate('/doctor/dashboard');
        } else if (response.data.user.role === 'admin') {
          navigate('/admin/dashboard');
        }
      } else {
        setError('Invalid response from server. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Login failed. Please check your credentials and try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Doctor Appointment System</h1>
        
        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
          <button
            className={`btn ${role === 'patient' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setRole('patient')}
            style={{ flex: 1 }}
          >
            Patient
          </button>
          <button
            className={`btn ${role === 'doctor' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setRole('doctor')}
            style={{ flex: 1 }}
          >
            Doctor
          </button>
          <button
            className={`btn ${role === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setRole('admin')}
            style={{ flex: 1 }}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder={`${role.charAt(0).toUpperCase() + role.slice(1)} email`}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Password"
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : `Login as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
          <p>Demo Credentials:</p>
          <p>Admin: admin@example.com / admin123</p>
          <p>Patient: patient1@example.com / patient123</p>
          <p>Doctor: doctor1@example.com / doctor123</p>
          <div style={{ marginTop: '15px', display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/register/patient" style={{ color: '#007bff', textDecoration: 'none' }}>
              Register as Patient
            </a>
            <span style={{ color: '#999' }}>|</span>
            <a href="/register/doctor" style={{ color: '#007bff', textDecoration: 'none' }}>
              Register as Doctor
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

