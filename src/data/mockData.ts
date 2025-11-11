// Mock data for the telehealth application

export const MOCK_DOCTORS = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'General Physician', available: true, rating: 4.8 },
  { id: '2', name: 'Dr. Michael Chen', specialty: 'Cardiologist', available: true, rating: 4.9 },
  { id: '3', name: 'Dr. Emily Davis', specialty: 'Dermatologist', available: true, rating: 4.7 },
  { id: '4', name: 'Dr. Robert Wilson', specialty: 'Pediatrician', available: true, rating: 4.6 },
  { id: '5', name: 'Dr. Lisa Anderson', specialty: 'Neurologist', available: true, rating: 4.8 },
]

export const MOCK_APPOINTMENTS = [
  {
    id: 'apt-1',
    doctorId: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'General Physician',
    date: '2025-11-15',
    time: '10:00 AM',
    type: 'video' as const,
    status: 'upcoming' as const,
    notes: 'Routine checkup'
  },
  {
    id: 'apt-2',
    doctorId: '2',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Cardiologist',
    date: '2025-11-18',
    time: '2:30 PM',
    type: 'video' as const,
    status: 'upcoming' as const,
  },
]

export const MOCK_PRESCRIPTIONS = [
  {
    id: 'rx-1',
    medication: 'Amoxicillin',
    dosage: '500mg',
    frequency: 'Three times daily',
    duration: '7 days',
    doctor: 'Dr. Sarah Johnson',
    date: '2025-11-05',
    status: 'active' as const,
    refills: 2
  },
  {
    id: 'rx-2',
    medication: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    duration: 'Ongoing',
    doctor: 'Dr. Michael Chen',
    date: '2025-10-15',
    status: 'active' as const,
    refills: 5
  },
]

export const MOCK_MEDICAL_RECORDS = [
  { id: 'rec-1', title: 'Blood Test Results', date: '2025-11-05', doctor: 'Dr. Sarah Johnson', type: 'Lab Results', fileUrl: '#' },
  { id: 'rec-2', title: 'X-Ray Report', date: '2025-10-28', doctor: 'Dr. Michael Chen', type: 'Imaging', fileUrl: '#' },
  { id: 'rec-3', title: 'Annual Physical Exam', date: '2025-10-15', doctor: 'Dr. Emily Davis', type: 'Checkup', fileUrl: '#' },
]

export const MOCK_NOTIFICATIONS = [
  { id: 'notif-1', type: 'appointment', title: 'Upcoming Appointment', message: 'You have an appointment with Dr. Sarah Johnson tomorrow at 10:00 AM', time: '2 hours ago', read: false },
  { id: 'notif-2', type: 'prescription', title: 'Prescription Ready', message: 'Your prescription for Amoxicillin is ready for pickup', time: '1 day ago', read: false },
  { id: 'notif-3', type: 'message', title: 'New Message', message: 'Dr. Michael Chen sent you a message', time: '2 days ago', read: true },
]

export const MOCK_MESSAGES = [
  {
    id: 'msg-1',
    doctorId: '1',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'General Physician',
    lastMessage: 'Your test results look good. Let me know if you have any questions.',
    time: '2 hours ago',
    unread: 2
  },
]

