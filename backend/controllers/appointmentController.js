const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

/**
 * Book an appointment - Patient only
 * POST /api/appointments
 */
exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;

    // Verify doctor exists and is approved
    const doctorProfile = await Doctor.findOne({ userId: doctorId, isApproved: true });
    if (!doctorProfile) {
      return res.status(404).json({ message: 'Doctor not found or not approved' });
    }

    // Normalize date to start of day for comparison
    const appointmentDate = new Date(date);
    appointmentDate.setHours(0, 0, 0, 0);

    // Check for double booking
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date: appointmentDate,
      time
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    // Create appointment
    const appointment = new Appointment({
      patientId: req.user._id,
      doctorId,
      doctorProfileId: doctorProfile._id,
      date: appointmentDate,
      time,
      reason,
      status: 'pending'
    });

    await appointment.save();

    // Populate details
    await appointment.populate('patientId', 'name email');
    await appointment.populate('doctorId', 'name email');

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get patient appointments - Patient only
 * GET /api/appointments/patient
 */
exports.getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id })
      .populate('doctorId', 'name email')
      .populate('doctorProfileId', 'specialization')
      .sort({ date: -1, createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get doctor appointments - Doctor only
 * GET /api/appointments/doctor
 */
exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctorProfile = await Doctor.findOne({ userId: req.user._id });
    if (!doctorProfile) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    const appointments = await Appointment.find({ doctorId: req.user._id })
      .populate('patientId', 'name email')
      .sort({ date: -1, createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Update appointment status - Doctor only
 * PUT /api/appointments/:id/status
 */
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['approved', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Verify doctor owns this appointment
    if (appointment.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    appointment.status = status;
    await appointment.save();

    await appointment.populate('patientId', 'name email');
    await appointment.populate('doctorId', 'name email');

    res.json({
      message: `Appointment ${status} successfully`,
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get all appointments - Admin only
 * GET /api/appointments/all
 */
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId', 'name email')
      .populate('doctorId', 'name email')
      .populate('doctorProfileId', 'specialization')
      .sort({ date: -1, createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Get appointment statistics - Admin only
 * GET /api/appointments/stats
 */
exports.getAppointmentStats = async (req, res) => {
  try {
    const totalAppointments = await Appointment.countDocuments();
    const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });
    const approvedAppointments = await Appointment.countDocuments({ status: 'approved' });
    const completedAppointments = await Appointment.countDocuments({ status: 'completed' });
    const rejectedAppointments = await Appointment.countDocuments({ status: 'rejected' });

    // Appointments per day (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const appointmentsPerDay = await Appointment.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Doctor-wise appointments
    const doctorWiseAppointments = await Appointment.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'doctorId',
          foreignField: '_id',
          as: 'doctor'
        }
      },
      {
        $unwind: '$doctor'
      },
      {
        $group: {
          _id: '$doctorId',
          doctorName: { $first: '$doctor.name' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      totalAppointments,
      pendingAppointments,
      approvedAppointments,
      completedAppointments,
      rejectedAppointments,
      appointmentsPerDay,
      doctorWiseAppointments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

