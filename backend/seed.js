const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

/**
 * Seed script to populate database with sample data
 * Run with: npm run seed
 */

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Doctor.deleteMany({});
    await Appointment.deleteMany({});
    console.log('Cleared existing data');

    // Create Admin
    const admin = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();
    console.log('Created admin user');

    // Create Patients
    const patient1 = new User({
      name: 'John Doe',
      email: 'patient1@example.com',
      password: 'patient123',
      role: 'patient'
    });
    await patient1.save();

    const patient2 = new User({
      name: 'Jane Smith',
      email: 'patient2@example.com',
      password: 'patient123',
      role: 'patient'
    });
    await patient2.save();
    console.log('Created patient users');

    // Create Doctors
    const doctor1User = new User({
      name: 'Dr. Sarah Johnson',
      email: 'doctor1@example.com',
      password: 'doctor123',
      role: 'doctor'
    });
    await doctor1User.save();

    const doctor1 = new Doctor({
      userId: doctor1User._id,
      specialization: 'Cardiology',
      experience: 10,
      availability: 'Available',
      isApproved: true,
      approvedBy: admin._id,
      approvedAt: new Date()
    });
    await doctor1.save();

    const doctor2User = new User({
      name: 'Dr. Michael Brown',
      email: 'doctor2@example.com',
      password: 'doctor123',
      role: 'doctor'
    });
    await doctor2User.save();

    const doctor2 = new Doctor({
      userId: doctor2User._id,
      specialization: 'Neurology',
      experience: 8,
      availability: 'Available',
      isApproved: true,
      approvedBy: admin._id,
      approvedAt: new Date()
    });
    await doctor2.save();

    const doctor3User = new User({
      name: 'Dr. Emily Davis',
      email: 'doctor3@example.com',
      password: 'doctor123',
      role: 'doctor'
    });
    await doctor3User.save();

    const doctor3 = new Doctor({
      userId: doctor3User._id,
      specialization: 'Pediatrics',
      experience: 5,
      availability: 'Available',
      isApproved: true,
      approvedBy: admin._id,
      approvedAt: new Date()
    });
    await doctor3.save();

    // Create pending doctor
    const doctor4User = new User({
      name: 'Dr. Robert Wilson',
      email: 'doctor4@example.com',
      password: 'doctor123',
      role: 'doctor'
    });
    await doctor4User.save();

    const doctor4 = new Doctor({
      userId: doctor4User._id,
      specialization: 'Dermatology',
      experience: 7,
      availability: 'Available',
      isApproved: false
    });
    await doctor4.save();
    console.log('Created doctor users');

    // Create Appointments
    const appointment1 = new Appointment({
      patientId: patient1._id,
      doctorId: doctor1User._id,
      doctorProfileId: doctor1._id,
      date: new Date(Date.now() + 86400000), // Tomorrow
      time: '10:00 AM',
      reason: 'Regular checkup',
      status: 'approved'
    });
    await appointment1.save();

    const appointment2 = new Appointment({
      patientId: patient2._id,
      doctorId: doctor2User._id,
      doctorProfileId: doctor2._id,
      date: new Date(Date.now() + 172800000), // Day after tomorrow
      time: '2:00 PM',
      reason: 'Headache consultation',
      status: 'pending'
    });
    await appointment2.save();

    const appointment3 = new Appointment({
      patientId: patient1._id,
      doctorId: doctor3User._id,
      doctorProfileId: doctor3._id,
      date: new Date(Date.now() - 86400000), // Yesterday
      time: '11:00 AM',
      reason: 'Child vaccination',
      status: 'completed'
    });
    await appointment3.save();
    console.log('Created appointments');

    console.log('\n=== Seed Data Summary ===');
    console.log('Admin: admin@example.com / admin123');
    console.log('Patients: patient1@example.com / patient123, patient2@example.com / patient123');
    console.log('Doctors: doctor1@example.com / doctor123, doctor2@example.com / doctor123, doctor3@example.com / doctor123');
    console.log('Pending Doctor: doctor4@example.com / doctor123');
    console.log('\nSeed data created successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();


