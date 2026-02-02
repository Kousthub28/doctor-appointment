import { useState, useEffect } from 'react';
import { adminAPI, doctorAPI, appointmentAPI } from '../services/api';
import { getAuth } from '../utils/auth';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

/**
 * Admin Dashboard Component
 * Analytics, doctor approval, and user management
 */
const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [appointmentStats, setAppointmentStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const { user } = getAuth();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, patientsRes, doctorsRes, pendingRes, appointmentStatsRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getAllPatients(),
        adminAPI.getAllDoctors(),
        doctorAPI.getPendingDoctors(),
        appointmentAPI.getAppointmentStats()
      ]);

      setStats(statsRes.data);
      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
      setPendingDoctors(pendingRes.data);
      setAppointmentStats(appointmentStatsRes.data);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    }
  };

  const handleDoctorApproval = async (doctorId, action) => {
    setLoading(true);
    try {
      await doctorAPI.approveDoctor(doctorId, action);
      alert(`Doctor ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      loadDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update doctor status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Admin Dashboard</h1>
        <div>
          <span>Welcome, {user?.name}</span>
          <button className="btn btn-secondary" onClick={() => { localStorage.clear(); window.location.href = '/' }} style={{ marginLeft: '20px' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '20px', borderBottom: '2px solid #ddd' }}>
        <button
          className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('dashboard')}
          style={{ marginRight: '10px' }}
        >
          Dashboard
        </button>
        <button
          className={`btn ${activeTab === 'doctors' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('doctors')}
          style={{ marginRight: '10px' }}
        >
          Doctor Approval
        </button>
        <button
          className={`btn ${activeTab === 'patients' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('patients')}
          style={{ marginRight: '10px' }}
        >
          Patients
        </button>
        <button
          className={`btn ${activeTab === 'all-doctors' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('all-doctors')}
        >
          All Doctors
        </button>
      </div>

      {activeTab === 'dashboard' && (
        <>
          {stats && (
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{stats.totalPatients}</h3>
                <p>Total Patients</p>
              </div>
              <div className="stat-card">
                <h3>{stats.totalDoctors}</h3>
                <p>Total Doctors</p>
              </div>
              <div className="stat-card">
                <h3>{stats.totalAppointments}</h3>
                <p>Total Appointments</p>
              </div>
              <div className="stat-card">
                <h3>{stats.pendingDoctors}</h3>
                <p>Pending Approvals</p>
              </div>
            </div>
          )}

          {appointmentStats && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
              <div className="card">
                <h3>Appointments Per Day (Last 7 Days)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={appointmentStats.appointmentsPerDay}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="_id" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="count" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="card">
                <h3>Doctor-wise Appointments</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={appointmentStats.doctorWiseAppointments}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="doctorName" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {appointmentStats && (
            <div className="card" style={{ marginTop: '20px' }}>
              <h3>Appointment Statistics</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>{appointmentStats.pendingAppointments}</h3>
                  <p>Pending</p>
                </div>
                <div className="stat-card">
                  <h3>{appointmentStats.approvedAppointments}</h3>
                  <p>Approved</p>
                </div>
                <div className="stat-card">
                  <h3>{appointmentStats.completedAppointments}</h3>
                  <p>Completed</p>
                </div>
                <div className="stat-card">
                  <h3>{appointmentStats.rejectedAppointments}</h3>
                  <p>Rejected</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'doctors' && (
        <div>
          <h2>Pending Doctor Approvals</h2>
          {pendingDoctors.length === 0 ? (
            <p>No pending doctor approvals.</p>
          ) : (
            <div className="card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Registered Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingDoctors.map((doctor) => (
                    <tr key={doctor._id}>
                      <td>{doctor.userId.name}</td>
                      <td>{doctor.userId.email}</td>
                      <td>{doctor.specialization}</td>
                      <td>{doctor.experience} years</td>
                      <td>{new Date(doctor.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn btn-success"
                          onClick={() => handleDoctorApproval(doctor._id, 'approve')}
                          disabled={loading}
                          style={{ marginRight: '5px', padding: '5px 10px', fontSize: '14px' }}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDoctorApproval(doctor._id, 'reject')}
                          disabled={loading}
                          style={{ padding: '5px 10px', fontSize: '14px' }}
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'patients' && (
        <div>
          <h2>All Patients</h2>
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Registered Date</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.name}</td>
                    <td>{patient.email}</td>
                    <td>{new Date(patient.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'all-doctors' && (
        <div>
          <h2>All Doctors</h2>
          <div className="card">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Status</th>
                  <th>Approved Date</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>{doctor.userId.name}</td>
                    <td>{doctor.userId.email}</td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.experience} years</td>
                    <td>
                      {doctor.isApproved ? (
                        <span className="badge badge-approved">Approved</span>
                      ) : (
                        <span className="badge badge-pending">Pending</span>
                      )}
                    </td>
                    <td>{doctor.approvedAt ? new Date(doctor.approvedAt).toLocaleDateString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;


