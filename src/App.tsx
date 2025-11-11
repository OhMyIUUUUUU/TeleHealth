import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Signup } from './pages/Signup'
import { Login } from './pages/Login'
import { DashboardHome } from './pages/DashboardHome'
import { BookAppointment, MyAppointments, AppointmentDetailsPage } from './pages/appointments'
import { ConsultationRoom } from './pages/consultation'
import { MedicalRecords, RecordDetails } from './pages/medical-records'
import { Prescriptions, PrescriptionDetails } from './pages/prescriptions'
import { Messages } from './pages/messages'
import { Notifications } from './pages/notifications'
import { Profile } from './pages/profile'
import { Help } from './pages/help'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to signup */}
        <Route path="/" element={<Navigate to="/signup" replace />} />
        
        {/* Auth Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes - Dashboard */}
        <Route path="/dashboard" element={<DashboardHome />} />
        
        {/* Appointments */}
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/appointments" element={<MyAppointments />} />
        <Route path="/appointments/:id" element={<AppointmentDetailsPage />} />
        
        {/* Consultation */}
        <Route path="/consultation" element={<ConsultationRoom />} />
        
        {/* Medical Records */}
        <Route path="/medical-records" element={<MedicalRecords />} />
        <Route path="/medical-records/:id" element={<RecordDetails />} />
        
        {/* Prescriptions */}
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/prescriptions/:id" element={<PrescriptionDetails />} />
        
        {/* Messages */}
        <Route path="/messages" element={<Messages />} />
        
        {/* Notifications */}
        <Route path="/notifications" element={<Notifications />} />
        
        {/* Profile */}
        <Route path="/profile" element={<Profile />} />
        
        {/* Help */}
        <Route path="/help" element={<Help />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
