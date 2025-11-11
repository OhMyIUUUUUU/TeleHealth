import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_DOCTORS } from '../../data/mockData'

export const BookAppointment = () => {
  const navigate = useNavigate()
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [appointmentType, setAppointmentType] = useState<'video' | 'in-person'>('video')
  const [notes, setNotes] = useState('')

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      alert('Please fill in all required fields')
      return
    }

    const doctor = MOCK_DOCTORS.find(d => d.id === selectedDoctor)
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}')

    const appointment = {
      id: `apt-${Date.now()}`,
      doctorId: selectedDoctor,
      doctorName: doctor?.name || '',
      specialty: doctor?.specialty || '',
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      status: 'upcoming',
      notes,
      userEmail: loggedInUser.email,
    }

    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')
    appointments.push(appointment)
    localStorage.setItem('appointments', JSON.stringify(appointments))

    alert('Appointment booked successfully!')
    navigate('/appointments')
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Book New Appointment</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Doctor Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Select Doctor</label>
            <div className="grid grid-cols-1 gap-3">
              {MOCK_DOCTORS.map((doctor) => (
                <button
                  key={doctor.id}
                  type="button"
                  onClick={() => setSelectedDoctor(doctor.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedDoctor === doctor.id
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{doctor.name}</p>
                      <p className="text-sm text-gray-600">{doctor.specialty}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              required
            />
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Select Time</label>
            <div className="grid grid-cols-4 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === time
                      ? 'bg-green-600 text-white'
                      : 'bg-white border-2 border-gray-200 hover:border-green-300 text-gray-700'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Appointment Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Appointment Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAppointmentType('video')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  appointmentType === 'video'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-xl">📹</span>
                  <span className="font-medium">Video Call</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setAppointmentType('in-person')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  appointmentType === 'in-person'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-xl">🏥</span>
                  <span className="font-medium">In-Person</span>
                </div>
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              placeholder="Any special requirements or concerns..."
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition shadow-lg"
            >
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

