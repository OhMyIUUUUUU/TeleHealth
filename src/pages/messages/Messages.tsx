import { useState } from 'react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_MESSAGES } from '../../data/mockData'

export const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(MOCK_MESSAGES[0])
  const [message, setMessage] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { sender: 'doctor', text: 'Hi! Your test results have come back and everything looks good.', time: '2 hours ago' },
    { sender: 'patient', text: "That's great news! Thank you for letting me know.", time: '2 hours ago' },
    { sender: 'doctor', text: "You're welcome! Keep up with your healthy lifestyle.", time: '2 hours ago' },
  ])

  const handleSend = () => {
    if (!message.trim()) return
    setChatMessages([...chatMessages, { sender: 'patient', text: message, time: 'Just now' }])
    setMessage('')
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 250px)' }}>
        <div className="grid grid-cols-3 h-full">
          {/* Conversations List */}
          <div className="col-span-1 border-r border-gray-200 p-4">
            <h3 className="font-bold text-gray-900 mb-4">Conversations</h3>
            {MOCK_MESSAGES.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className="w-full text-left p-4 rounded-xl hover:bg-gray-50 transition mb-2 border border-gray-200"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-semibold text-sm text-gray-900">{conv.doctorName}</p>
                      {conv.unread > 0 && (
                        <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">{conv.unread}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{conv.specialty}</p>
                    <p className="text-xs text-gray-600 truncate">{conv.lastMessage}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Chat Area */}
          <div className="col-span-2 flex flex-col">
            {/* Chat Header */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedConversation.doctorName}</h3>
                  <p className="text-sm text-gray-600">{selectedConversation.specialty}</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`mb-4 ${msg.sender === 'patient' ? 'text-right' : ''}`}>
                  <div className={`inline-block px-4 py-3 rounded-2xl max-w-md ${
                    msg.sender === 'doctor'
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-green-600 text-white'
                  }`}>
                    <p>{msg.text}</p>
                    <p className="text-xs mt-1 opacity-75">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                />
                <button
                  onClick={handleSend}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

