const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { auth, authorize } = require('../middleware/auth');

/**
 * Appointment Routes
 * 
 * POST /api/appointments - Book an appointment (patient only)
 * GET /api/appointments/patient - Get patient's appointments (patient only)
 * GET /api/appointments/doctor - Get doctor's appointments (doctor only)
 * PUT /api/appointments/:id/status - Update appointment status (doctor only)
 * GET /api/appointments/all - Get all appointments (admin only)
 * GET /api/appointments/stats - Get appointment statistics (admin only)
 */
router.post('/', auth, authorize('patient'), appointmentController.bookAppointment);
router.get('/patient', auth, authorize('patient'), appointmentController.getPatientAppointments);
router.get('/doctor', auth, authorize('doctor'), appointmentController.getDoctorAppointments);
router.put('/:id/status', auth, authorize('doctor'), appointmentController.updateAppointmentStatus);
router.get('/all', auth, authorize('admin'), appointmentController.getAllAppointments);
router.get('/stats', auth, authorize('admin'), appointmentController.getAppointmentStats);

module.exports = router;


