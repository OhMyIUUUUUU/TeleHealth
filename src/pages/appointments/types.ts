// Appointment Types

export interface Doctor {
  id: string
  name: string
  specialty: string
  avatar?: string
  available: boolean
}

export interface TimeSlot {
  time: string
  available: boolean
}

export interface Appointment {
  id: string
  doctorId: string
  doctorName: string
  specialty: string
  date: string
  time: string
  type: 'video' | 'in-person'
  status: 'upcoming' | 'completed' | 'cancelled'
  notes?: string
  userEmail: string
}

export const MOCK_DOCTORS: Doctor[] = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'General Physician', available: true },
  { id: '2', name: 'Dr. Michael Chen', specialty: 'Cardiologist', available: true },
  { id: '3', name: 'Dr. Emily Davis', specialty: 'Dermatologist', available: true },
  { id: '4', name: 'Dr. Robert Wilson', specialty: 'Pediatrician', available: true },
  { id: '5', name: 'Dr. Lisa Anderson', specialty: 'Neurologist', available: true },
]

export const TIME_SLOTS: TimeSlot[] = [
  { time: '09:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '02:00 PM', available: true },
  { time: '03:00 PM', available: true },
  { time: '04:00 PM', available: false },
  { time: '05:00 PM', available: true },
]

