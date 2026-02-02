# Frontend Documentation

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Project Structure

```
src/
├── components/        # Reusable components
│   └── ProtectedRoute.jsx
├── pages/            # Page components
│   ├── Login.jsx
│   ├── DoctorRegister.jsx
│   ├── PatientDashboard.jsx
│   ├── DoctorDashboard.jsx
│   └── AdminDashboard.jsx
├── services/         # API services
│   └── api.js
├── utils/            # Utility functions
│   └── auth.js
├── App.jsx           # Main app component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Features

### Authentication
- Role-based login (Patient, Doctor, Admin)
- JWT token storage in localStorage
- Automatic token refresh on API calls
- Protected routes based on user role

### Patient Features
- View approved doctors
- Book appointments
- View appointment history
- Appointment status tracking

### Doctor Features
- View scheduled appointments
- Approve/reject appointments
- Mark appointments as completed
- Update availability status

### Admin Features
- Dashboard with statistics
- Charts for appointments
- Doctor approval system
- View all patients and doctors

## Routing

- `/` - Login page
- `/register/doctor` - Doctor registration
- `/patient/dashboard` - Patient dashboard (protected)
- `/doctor/dashboard` - Doctor dashboard (protected)
- `/admin/dashboard` - Admin dashboard (protected)

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.


