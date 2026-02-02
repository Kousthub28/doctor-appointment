const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const { auth, authorize } = require('../middleware/auth');

/**
 * Doctor Routes
 * 
 * GET /api/doctors - Get all approved doctors (public for patients)
 * GET /api/doctors/all - Get all doctors including pending (admin only)
 * GET /api/doctors/pending - Get pending doctors (admin only)
 * PUT /api/doctors/:id/approve - Approve/reject doctor (admin only)
 * GET /api/doctors/profile - Get doctor's own profile (doctor only)
 * PUT /api/doctors/availability - Update availability (doctor only)
 */
router.get('/', doctorController.getAllDoctors);
router.get('/all', auth, authorize('admin'), doctorController.getAllDoctorsAdmin);
router.get('/pending', auth, authorize('admin'), doctorController.getPendingDoctors);
router.put('/:id/approve', auth, authorize('admin'), doctorController.approveDoctor);
router.get('/profile', auth, authorize('doctor'), doctorController.getDoctorProfile);
router.put('/availability', auth, authorize('doctor'), doctorController.updateAvailability);

module.exports = router;


