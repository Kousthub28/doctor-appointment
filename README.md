# Doctor Appointment System

A complete MERN stack application for managing doctor appointments with role-based access control.

## Features

### Authentication & Roles
- JWT-based authentication
- Three roles: Patient, Doctor, Admin
- Separate login pages for each role
- Role-based route protection
- Patient and Doctor registration

### Patient Features
- Register new account
- View list of approved doctors
- Book appointments with date, time, and reason
- View appointment status (Pending, Approved, Rejected, Completed)
- Prevent double booking

### Doctor Features
- Register with specialization and experience
- Account remains inactive until admin approval
- View all scheduled appointments
- Approve, reject, or mark appointments as completed
- Update availability status

### Admin Features
- Dashboard with analytics (total patients, doctors, appointments)
- Charts for appointments per day and doctor-wise appointments
- Approve or reject doctor registrations
- View all patients and doctors in table format

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React.js with functional components
- React Router for routing
- Axios for API calls
- Recharts for data visualization
- Vite for build tooling

## Project Structure

```
doctor-appointment/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth middleware
│   ├── utils/           # Utility functions
│   ├── server.js        # Express server
│   └── seed.js          # Seed data script
│
└── frontend/
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   ├── utils/       # Utility functions
    │   └── App.jsx      # Main app component
    └── vite.config.js
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor-appointment
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start MongoDB (if running locally)

5. Seed the database (optional):
```bash
npm run seed
```

6. Start the server:
```bash
npm start
# or for development
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

## Demo Credentials

After running the seed script:

- **Admin:** `admin@example.com` / `admin123`
- **Patient:** `patient1@example.com` / `patient123`
- **Doctor:** `doctor1@example.com` / `doctor123`

## API Documentation

See `backend/README.md` for detailed API documentation.

## License

MIT License

