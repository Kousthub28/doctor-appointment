const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth } = require('../middleware/auth');

/**
 * Authentication Routes
 * 
 * POST /api/auth/register/patient - Register a new patient
 * POST /api/auth/register/doctor - Register a new doctor (pending approval)
 * POST /api/auth/login - Login (patient, doctor, or admin)
 * GET /api/auth/me - Get current user profile (protected)
 */
router.post('/register/patient', authController.registerPatient);
router.post('/register/doctor', authController.registerDoctor);
router.post('/login', authController.login);
router.get('/me', auth, authController.getMe);

module.exports = router;


