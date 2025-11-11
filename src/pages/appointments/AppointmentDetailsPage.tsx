import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'

export const AppointmentDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [appointment, setAppointment] = useState<any>(null)

  useEffect(() => {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')
    const found = appointments.find((apt: any) => apt.id === id)
    setAppointment(found)
  }, [id])

  const handleCancel = () => {
    if (!confirm('Cancel this appointment?')) return

    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]')
    const updated = appointments.map((apt: any) =>
      apt.id === id ? { ...apt, status: 'cancelled' } : apt
    )
    localStorage.setItem('appointments', JSON.stringify(updated))
    alert('Appointment cancelled')
    navigate('/appointments')
  }

  if (!appointment) {
    return (
      <DashboardLayout>
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
          <p className="text-gray-600">Appointment not found</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Appointment Details</h2>
        
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{appointment.doctorName}</h3>
              <p className="text-gray-600">{appointment.specialty}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="font-semibold">{new Date(appointment.date).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Time</p>
              <p className="font-semibold">{appointment.time}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Type</p>
              <p className="font-semibold capitalize">{appointment.type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="font-semibold capitalize">{appointment.status}</p>
            </div>
          </div>

          {appointment.notes && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Notes</p>
              <p className="text-gray-900">{appointment.notes}</p>
            </div>
          )}

          {appointment.status === 'upcoming' && (
            <div className="flex gap-3 pt-4">
              {appointment.type === 'video' && (
                <button
                  onClick={() => navigate('/consultation')}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
                >
                  Join Video Call
                </button>
              )}
              <button
                onClick={handleCancel}
                className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition"
              >
                Cancel Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

