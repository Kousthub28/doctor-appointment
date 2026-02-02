# Backend API Documentation

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doctor-appointment
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

3. Start MongoDB (if running locally)

4. Seed database (optional):
```bash
npm run seed
```

5. Start server:
```bash
npm start
# or for development
npm run dev
```

## API Endpoints

### Authentication

#### Register Patient
- **POST** `/api/auth/register/patient`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "patient@example.com",
    "password": "password123"
  }
  ```

#### Register Doctor
- **POST** `/api/auth/register/doctor`
- **Body:**
  ```json
  {
    "name": "Dr. Jane Smith",
    "email": "doctor@example.com",
    "password": "password123",
    "specialization": "Cardiology",
    "experience": 10
  }
  ```

#### Login
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "role": "patient" // or "doctor" or "admin"
  }
  ```
- **Response:** Returns JWT token and user object

#### Get Current User
- **GET** `/api/auth/me`
- **Headers:** `Authorization: Bearer <token>`

### Doctors

#### Get All Approved Doctors
- **GET** `/api/doctors`
- **Access:** Public (for patients)

#### Get Pending Doctors (Admin Only)
- **GET** `/api/doctors/pending`
- **Headers:** `Authorization: Bearer <token>`

#### Approve/Reject Doctor (Admin Only)
- **PUT** `/api/doctors/:id/approve`
- **Body:**
  ```json
  {
    "action": "approve" // or "reject"
  }
  ```

#### Get Doctor Profile (Doctor Only)
- **GET** `/api/doctors/profile`
- **Headers:** `Authorization: Bearer <token>`

#### Update Availability (Doctor Only)
- **PUT** `/api/doctors/availability`
- **Body:**
  ```json
  {
    "availability": "Available" // or "Busy" or "On Leave"
  }
  ```

### Appointments

#### Book Appointment (Patient Only)
- **POST** `/api/appointments`
- **Body:**
  ```json
  {
    "doctorId": "doctor_user_id",
    "date": "2024-01-15",
    "time": "10:00 AM",
    "reason": "Regular checkup"
  }
  ```

#### Get Patient Appointments (Patient Only)
- **GET** `/api/appointments/patient`
- **Headers:** `Authorization: Bearer <token>`

#### Get Doctor Appointments (Doctor Only)
- **GET** `/api/appointments/doctor`
- **Headers:** `Authorization: Bearer <token>`

#### Update Appointment Status (Doctor Only)
- **PUT** `/api/appointments/:id/status`
- **Body:**
  ```json
  {
    "status": "approved" // or "rejected" or "completed"
  }
  ```

#### Get All Appointments (Admin Only)
- **GET** `/api/appointments/all`
- **Headers:** `Authorization: Bearer <token>`

#### Get Appointment Statistics (Admin Only)
- **GET** `/api/appointments/stats`
- **Headers:** `Authorization: Bearer <token>`

### Admin

#### Get Dashboard Statistics (Admin Only)
- **GET** `/api/admin/stats`
- **Headers:** `Authorization: Bearer <token>`

#### Get All Patients (Admin Only)
- **GET** `/api/admin/patients`
- **Headers:** `Authorization: Bearer <token>`

#### Get All Doctors (Admin Only)
- **GET** `/api/admin/doctors`
- **Headers:** `Authorization: Bearer <token>`

## Error Responses

All errors follow this format:
```json
{
  "message": "Error message here"
}
```

Common status codes:
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error


