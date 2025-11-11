import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import { MOCK_APPOINTMENTS, MOCK_PRESCRIPTIONS, MOCK_NOTIFICATIONS } from '../data/mockData'

export const DashboardHome = () => {
  const navigate = useNavigate()
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  useEffect(() => {
    if (!loggedInUser) {
      navigate('/login')
    }
  }, [loggedInUser, navigate])

  if (!loggedInUser) return null

  const nextAppointment = MOCK_APPOINTMENTS[0]
  const unreadNotifications = MOCK_NOTIFICATIONS.filter(n => !n.read).length

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
          Welcome Back, {loggedInUser.email.split('@')[0]}! 👋
        </h2>
        <p className="text-sm sm:text-base text-gray-600">Here's your health overview for today</p>
      </div>

      {/* Stats Grid - Flexible Grid Layout */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6">
        {[
          { label: 'Appointments', value: String(MOCK_APPOINTMENTS.length), icon: '📅', color: 'bg-blue-100 text-blue-600', link: '/appointments' },
          { label: 'Health Records', value: '12', icon: '📋', color: 'bg-purple-100 text-purple-600', link: '/medical-records' },
          { label: 'Prescriptions', value: String(MOCK_PRESCRIPTIONS.length), icon: '💊', color: 'bg-pink-100 text-pink-600', link: '/prescriptions' },
          { label: 'Notifications', value: String(unreadNotifications), icon: '🔔', color: 'bg-green-100 text-green-600', link: '/notifications' },
        ].map((stat, index) => (
          <button
            key={index}
            onClick={() => navigate(stat.link)}
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 hover:shadow-xl transition-shadow transform hover:scale-105 duration-200 text-left"
          >
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className={`text-2xl sm:text-3xl lg:text-4xl w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Two Column Layout - Flexible Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 sm:gap-6">
        {/* Next Appointment - Takes 2fr on desktop */}
        <div className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 lg:p-8">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Next Appointment</h3>
          {nextAppointment ? (
            <div className="border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-green-500 transition-colors">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start space-x-3 sm:space-x-4 flex-1 w-full">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">{nextAppointment.doctorName}</h4>
                    <p className="text-sm sm:text-base text-gray-600 mb-2 sm:mb-3">{nextAppointment.specialty}</p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(nextAppointment.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {nextAppointment.time}
                      </span>
                      <span className="px-2 sm:px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                        {nextAppointment.type}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/consultation')}
                  className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-green-600 hover:bg-green-700 text-white text-sm sm:text-base font-medium rounded-lg transition whitespace-nowrap"
                >
                  Join Call
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No upcoming appointments</p>
          )}

          {/* Recent Prescriptions */}
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 mt-6 sm:mt-8">Active Prescriptions</h3>
          <div className="space-y-2 sm:space-y-3">
            {MOCK_PRESCRIPTIONS.slice(0, 2).map((rx) => (
              <div key={rx.id} className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-xl hover:border-green-500 transition-colors">
                <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl sm:text-2xl">💊</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm sm:text-base text-gray-900 truncate">{rx.medication}</p>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{rx.dosage} - {rx.frequency}</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/prescriptions/${rx.id}`)}
                  className="text-green-600 hover:text-green-700 font-medium text-xs sm:text-sm ml-2 whitespace-nowrap"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications - Takes 1fr on desktop */}
        <div className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">Notifications</h3>
            <span className="px-2 sm:px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
              {unreadNotifications}
            </span>
          </div>
          <div className="space-y-2 sm:space-y-3 max-h-[500px] overflow-y-auto">
            {MOCK_NOTIFICATIONS.slice(0, 5).map((notif) => (
              <div
                key={notif.id}
                className={`p-3 sm:p-4 rounded-xl border transition-colors cursor-pointer ${
                  notif.read ? 'border-gray-200 bg-gray-50' : 'border-green-200 bg-green-50'
                }`}
                onClick={() => navigate('/notifications')}
              >
                <div className="flex items-start space-x-2">
                  <span className="text-base sm:text-lg mt-0.5 flex-shrink-0">
                    {notif.type === 'appointment' && '📅'}
                    {notif.type === 'prescription' && '💊'}
                    {notif.type === 'message' && '✉️'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-xs sm:text-sm text-gray-900 line-clamp-1">{notif.title}</p>
                      {!notif.read && (
                        <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0 mt-1"></div>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-1 sm:mb-2 line-clamp-2">{notif.message}</p>
                    <p className="text-xs text-gray-500">{notif.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="w-full mt-3 sm:mt-4 py-2 text-xs sm:text-sm text-green-600 hover:text-green-700 font-medium"
          >
            View All Notifications →
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}

