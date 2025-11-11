import { ReactNode, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

interface DashboardLayoutProps {
  children: ReactNode
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', path: '/dashboard' },
    { id: 'appointments', label: 'Appointments', icon: '📅', path: '/appointments' },
    { id: 'book', label: 'Book Appointment', icon: '➕', path: '/book-appointment' },
    { id: 'consultation', label: 'Consultation', icon: '📹', path: '/consultation' },
    { id: 'records', label: 'Medical Records', icon: '📋', path: '/medical-records' },
    { id: 'prescriptions', label: 'Prescriptions', icon: '💊', path: '/prescriptions' },
    { id: 'messages', label: 'Messages', icon: '✉️', path: '/messages' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', path: '/notifications' },
    { id: 'profile', label: 'Profile', icon: '👤', path: '/profile' },
    { id: 'help', label: 'Help & Support', icon: '❓', path: '/help' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-200 via-lime-100 to-green-50">
      {/* Top Header - Full Width */}
      <header className="bg-white shadow-sm sticky top-0 z-50 w-full">
        <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">Telehealth</h1>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* User Info - Show on tablet and up */}
              <div className="hidden sm:block text-right">
                <p className="text-xs sm:text-sm font-medium text-gray-900 truncate max-w-[120px] sm:max-w-none">
                  {loggedInUser?.email?.split('@')[0]}
                </p>
                <p className="hidden md:block text-xs text-gray-600 truncate max-w-[200px]">
                  {loggedInUser?.email}
                </p>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Logout Button - Show on tablet and up */}
              <button
                onClick={handleLogout}
                className="hidden sm:block px-3 sm:px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <nav className="px-4 py-2 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive(item.path)
                      ? 'bg-green-100 text-green-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
              >
                <span className="text-xl">🚪</span>
                <span>Logout</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Flexible Grid Layout - Sidebar + Main Content */}
      <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div 
          className={`grid grid-cols-1 gap-4 lg:gap-6 w-full transition-all duration-300 ${
            isSidebarCollapsed ? 'lg:grid-cols-[80px_1fr]' : 'lg:grid-cols-[250px_1fr]'
          }`}
        >
          {/* Sidebar - Desktop Only with Collapse Feature */}
          <aside className={`hidden lg:block flex-shrink-0 transition-all duration-300 ${isSidebarCollapsed ? 'w-[80px]' : 'w-[250px]'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-4 sticky top-24 transition-all duration-300">
              {/* Sidebar Header with Toggle */}
              <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} mb-4`}>
                {!isSidebarCollapsed && (
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h2 className="text-sm font-bold text-gray-900">Telehealth</h2>
                  </div>
                )}
                <button
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className={`p-2 hover:bg-gray-100 rounded-lg transition-colors ${isSidebarCollapsed ? '' : 'ml-auto'}`}
                  aria-label="Toggle sidebar"
                >
                  <svg 
                    className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${isSidebarCollapsed ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                </button>
              </div>

              {/* Navigation Menu */}
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center px-2' : 'space-x-3 px-4'} py-3 rounded-xl transition-all duration-200 group relative ${
                      isActive(item.path)
                        ? 'bg-green-100 text-green-700 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                    title={isSidebarCollapsed ? item.label : ''}
                  >
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    {!isSidebarCollapsed && (
                      <span className="text-sm whitespace-nowrap">{item.label}</span>
                    )}
                    {/* Tooltip for collapsed state */}
                    {isSidebarCollapsed && (
                      <span className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                        {item.label}
                      </span>
                    )}
                  </button>
                ))}
              </nav>

              {/* User Profile Section - Bottom */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                {isSidebarCollapsed ? (
                  <div className="flex justify-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {loggedInUser?.email?.split('@')[0] || 'User'}
                      </p>
                      <p className="text-xs text-gray-600 truncate">Patient</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Main Content - Flexible (1fr) */}
          <main className="min-w-0 flex-1 w-full">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

