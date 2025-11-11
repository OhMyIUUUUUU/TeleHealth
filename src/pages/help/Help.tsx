import { DashboardLayout } from '../../components/DashboardLayout'

export const Help = () => {
  const faqs = [
    { q: 'How do I book an appointment?', a: 'Click on "Book Appointment" from the dashboard and select your preferred doctor, date, and time.' },
    { q: 'How do I join a video consultation?', a: 'Go to your appointments and click "Join Video Call" 15 minutes before your scheduled time.' },
    { q: 'How can I view my medical records?', a: 'Navigate to "Medical Records" from the sidebar to access all your health documents.' },
    { q: 'How do I request a prescription refill?', a: 'Go to "Prescriptions", select the medication, and click "Request Refill".' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Help & Support</h2>
          <p className="text-gray-600">We're here to help you with any questions</p>
        </div>

        {/* Contact Support */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Support</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 border-2 border-gray-200 rounded-xl text-center hover:border-green-500 transition">
              <span className="text-4xl block mb-3">📧</span>
              <p className="font-semibold text-gray-900 mb-1">Email</p>
              <p className="text-sm text-gray-600">support@telehealth.com</p>
            </div>
            <div className="p-6 border-2 border-gray-200 rounded-xl text-center hover:border-green-500 transition">
              <span className="text-4xl block mb-3">📞</span>
              <p className="font-semibold text-gray-900 mb-1">Phone</p>
              <p className="text-sm text-gray-600">1-800-HEALTH</p>
            </div>
            <div className="p-6 border-2 border-gray-200 rounded-xl text-center hover:border-green-500 transition">
              <span className="text-4xl block mb-3">💬</span>
              <p className="font-semibold text-gray-900 mb-1">Live Chat</p>
              <p className="text-sm text-gray-600">Available 24/7</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

