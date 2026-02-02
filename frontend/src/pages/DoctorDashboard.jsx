import { useState, useEffect } from 'react';
import { appointmentAPI, doctorAPI } from '../services/api';
import { getAuth } from '../utils/auth';

/**
 * Doctor Dashboard Component
 * View and manage appointments
 */
const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [availability, setAvailability] = useState('Available');
  const [loading, setLoading] = useState(false);
  const { user } = getAuth();

  useEffect(() => {
    loadAppointments();
    loadDoctorProfile();
  }, []);

  const loadAppointments = async () => {
    try {
      const response = await appointmentAPI.getDoctorAppointments();
      setAppointments(response.data);
    } catch (err) {
      console.error('Error loading appointments:', err);
    }
  };

  const loadDoctorProfile = async () => {
    try {
      const response = await doctorAPI.getDoctorProfile();
      setDoctorProfile(response.data);
      setAvailability(response.data.availability);
    } catch (err) {
      console.error('Error loading doctor profile:', err);
    }
  };

  const handleStatusUpdate = async (appointmentId, status) => {
    setLoading(true);
    try {
      await appointmentAPI.updateAppointmentStatus(appointmentId, status);
      loadAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update appointment');
    } finally {
      setLoading(false);
    }
  };

  const handleAvailabilityUpdate = async () => {
    setLoading(true);
    try {
      await doctorAPI.updateAvailability(availability);
      alert('Availability updated successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update availability');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-pending',
      approved: 'badge-approved',
      rejected: 'badge-rejected',
      completed: 'badge-completed'
    };
    return <span className={`badge ${badges[status]}`}>{status.toUpperCase()}</span>;
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Doctor Dashboard</h1>
        <div>
          <span>Welcome, Dr. {user?.name}</span>
          <button className="btn btn-secondary" onClick={() => { localStorage.clear(); window.location.href = '/' }} style={{ marginLeft: '20px' }}>
            Logout
          </button>
        </div>
      </div>

      {doctorProfile && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <h2>Profile Information</h2>
          <p><strong>Specialization:</strong> {doctorProfile.specialization}</p>
          <p><strong>Experience:</strong> {doctorProfile.experience} years</p>
          <div style={{ marginTop: '15px' }}>
            <label><strong>Availability:</strong></label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              style={{ marginLeft: '10px', padding: '5px 10px' }}
            >
              <option value="Available">Available</option>
              <option value="Busy">Busy</option>
              <option value="On Leave">On Leave</option>
            </select>
            <button
              className="btn btn-primary"
              onClick={handleAvailabilityUpdate}
              disabled={loading}
              style={{ marginLeft: '10px' }}
            >
              Update
            </button>
          </div>
        </div>
      )}

      <h2 style={{ marginBottom: '20px' }}>Scheduled Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments scheduled.</p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.patientId.name}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.time}</td>
                  <td>{appointment.reason}</td>
                  <td>{getStatusBadge(appointment.status)}</td>
                  <td>
                    {appointment.status === 'pending' && (
                      <>
                        <button
                          className="btn btn-success"
                          onClick={() => handleStatusUpdate(appointment._id, 'approved')}
                          disabled={loading}
                          style={{ marginRight: '5px', padding: '5px 10px', fontSize: '14px' }}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleStatusUpdate(appointment._id, 'rejected')}
                          disabled={loading}
                          style={{ padding: '5px 10px', fontSize: '14px' }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {appointment.status === 'approved' && (
                      <button
                        className="btn btn-primary"
                        onClick={() => handleStatusUpdate(appointment._id, 'completed')}
                        disabled={loading}
                        style={{ padding: '5px 10px', fontSize: '14px' }}
                      >
                        Mark Completed
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;


