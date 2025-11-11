import { useState } from 'react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_NOTIFICATIONS } from '../../data/mockData'

export const Notifications = () => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Notifications</h2>
          <button
            onClick={markAllAsRead}
            className="text-sm text-green-600 hover:text-green-700 font-medium"
          >
            Mark all as read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markAsRead(notif.id)}
              className={`p-5 rounded-xl border-2 transition-all cursor-pointer ${
                notif.read
                  ? 'border-gray-200 bg-white'
                  : 'border-green-200 bg-green-50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">
                  {notif.type === 'appointment' && '📅'}
                  {notif.type === 'prescription' && '💊'}
                  {notif.type === 'message' && '✉️'}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">{notif.title}</h4>
                    {!notif.read && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{notif.message}</p>
                  <p className="text-xs text-gray-500">{notif.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

