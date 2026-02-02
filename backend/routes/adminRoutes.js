const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { auth, authorize } = require('../middleware/auth');

/**
 * Admin Routes
 * 
 * GET /api/admin/stats - Get dashboard statistics
 * GET /api/admin/patients - Get all patients
 * GET /api/admin/doctors - Get all doctors with profiles
 */
router.get('/stats', auth, authorize('admin'), adminController.getDashboardStats);
router.get('/patients', auth, authorize('admin'), adminController.getAllPatients);
router.get('/doctors', auth, authorize('admin'), adminController.getAllDoctors);

module.exports = router;


