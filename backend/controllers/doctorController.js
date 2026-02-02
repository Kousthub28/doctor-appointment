const Doctor = require('../models/Doctor');
const User = require('../models/User');

/**
 * Get all approved doctors
 * GET /api/doctors
 */
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isApproved: true })
      .populate('userId', 'name email')
      .select('-approvedBy -approvedAt');

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get all doctors (including pending) - Admin only
 * GET /api/doctors/all
 */
exports.getAllDoctorsAdmin = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate('userId', 'name email')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get pending doctors for approval - Admin only
 * GET /api/doctors/pending
 */
exports.getPendingDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isApproved: false })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Approve or reject doctor - Admin only
 * PUT /api/doctors/:id/approve
 */
exports.approveDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'approve' or 'reject'

    const doctor = await Doctor.findById(id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    if (action === 'approve') {
      doctor.isApproved = true;
      doctor.approvedBy = req.user._id;
      doctor.approvedAt = new Date();
      await doctor.save();

      res.json({ message: 'Doctor approved successfully', doctor });
    } else if (action === 'reject') {
      // Optionally delete doctor profile and user
      await Doctor.findByIdAndDelete(id);
      await User.findByIdAndDelete(doctor.userId);

      res.json({ message: 'Doctor registration rejected and removed' });
    } else {
      res.status(400).json({ message: 'Invalid action. Use "approve" or "reject"' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get doctor profile - Doctor only
 * GET /api/doctors/profile
 */
exports.getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id })
      .populate('userId', 'name email');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Update doctor availability - Doctor only
 * PUT /api/doctors/availability
 */
exports.updateAvailability = async (req, res) => {
  try {
    const { availability } = req.body;

    const doctor = await Doctor.findOne({ userId: req.user._id });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    doctor.availability = availability;
    await doctor.save();

    res.json({ message: 'Availability updated successfully', doctor });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


