const User = require('../models/User');
const Doctor = require('../models/Doctor');
const { generateToken } = require('../utils/jwt');

/**
 * Register a new patient
 * POST /api/auth/register/patient
 */
exports.registerPatient = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create new patient
    const user = new User({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'patient'
    });

    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      message: 'Patient registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Patient registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Register a new doctor (requires admin approval)
 * POST /api/auth/register/doctor
 */
exports.registerDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, experience } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Create new doctor user
    const user = new User({
      name,
      email,
      password,
      role: 'doctor'
    });

    await user.save();

    // Create doctor profile (not approved yet)
    const doctor = new Doctor({
      userId: user._id,
      specialization,
      experience,
      isApproved: false
    });

    await doctor.save();

    res.status(201).json({
      message: 'Doctor registered successfully. Waiting for admin approval.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Login user (patient, doctor, or admin)
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate input
    if (!email || !password || !role) {
      return res.status(400).json({ message: 'Email, password, and role are required' });
    }

    // Normalize email to lowercase for case-insensitive comparison
    const normalizedEmail = email.toLowerCase().trim();

    // Find user by email (case-insensitive)
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Verify role matches
    if (user.role !== role) {
      return res.status(403).json({ 
        message: `Access denied. This login is for ${role}s only. Your account is registered as ${user.role}.` 
      });
    }

    // For doctors, check if approved
    if (user.role === 'doctor') {
      const doctorProfile = await Doctor.findOne({ userId: user._id });
      if (!doctorProfile) {
        return res.status(403).json({ message: 'Doctor profile not found. Please contact administrator.' });
      }
      if (!doctorProfile.isApproved) {
        return res.status(403).json({ message: 'Your account is pending admin approval. Please wait for approval.' });
      }
    }

    // Verify password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get current user profile
 * GET /api/auth/me
 */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

