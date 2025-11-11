import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const ConsultationRoom = () => {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { sender: 'doctor', text: 'Hello! How can I help you today?', time: '10:00 AM' },
  ])

  const handleSendMessage = () => {
    if (!message.trim()) return
    setMessages([...messages, { sender: 'patient', text: message, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }])
    setMessage('')
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      alert(`File "${e.target.files[0].name}" uploaded successfully!`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-700 rounded-lg transition">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h2 className="text-white font-bold">Video Consultation</h2>
              <p className="text-gray-400 text-sm">Dr. Sarah Johnson</p>
            </div>
          </div>
          <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg">
            End Call
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 h-[calc(100vh-80px)]">
        {/* Video Area */}
        <div className="lg:col-span-3 p-6">
          <div className="bg-gray-800 rounded-2xl h-full flex items-center justify-center relative">
            <div className="text-center">
              <div className="w-32 h-32 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="text-white text-lg font-medium">Dr. Sarah Johnson</p>
              <p className="text-gray-400 text-sm">Video call in progress...</p>
            </div>

            {/* Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
              <button className="w-14 h-14 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>
              <button className="w-14 h-14 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center transition">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <button className="w-14 h-14 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Chat & Files Sidebar */}
        <div className="bg-gray-800 p-6 flex flex-col">
          <h3 className="text-white font-bold mb-4">Chat & Files</h3>
          
          {/* Messages */}
          <div className="flex-1 bg-gray-900 rounded-xl p-4 mb-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`mb-3 ${msg.sender === 'patient' ? 'text-right' : ''}`}>
                <div className={`inline-block px-4 py-2 rounded-lg ${
                  msg.sender === 'doctor' ? 'bg-gray-700 text-white' : 'bg-green-600 text-white'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs opacity-75 mt-1">{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSendMessage}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
            >
              Send
            </button>
          </div>

          {/* File Upload */}
          <label className="block">
            <div className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg cursor-pointer text-center transition">
              <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Medical File
            </div>
            <input type="file" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>
      </div>
    </div>
  )
}

