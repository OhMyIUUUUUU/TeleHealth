import { useState } from 'react'
import { DashboardLayout } from '../../components/DashboardLayout'

export const Profile = () => {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}')
  const [showPasswordChange, setShowPasswordChange] = useState(false)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{loggedInUser.email?.split('@')[0]}</h2>
              <p className="text-gray-600">{loggedInUser.email}</p>
              <button className="mt-2 text-sm text-green-600 hover:text-green-700 font-medium">
                Upload Photo
              </button>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" value={loggedInUser.email} disabled className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input type="tel" placeholder="+1 (555) 123-4567" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
            <button type="submit" className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition">
              Save Changes
            </button>
          </form>
        </div>

        {/* Security */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Security</h3>
          <button
            onClick={() => setShowPasswordChange(!showPasswordChange)}
            className="w-full px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl border-2 border-gray-200 transition flex items-center justify-between"
          >
            <span>Change Password</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {showPasswordChange && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-3">
              <input type="password" placeholder="Current Password" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              <input type="password" placeholder="New Password" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition">
                Update Password
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

