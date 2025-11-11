import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_MEDICAL_RECORDS } from '../../data/mockData'

export const RecordDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const record = MOCK_MEDICAL_RECORDS.find(r => r.id === id)

  if (!record) {
    return (
      <DashboardLayout>
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
          <p className="text-gray-600">Record not found</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <button onClick={() => navigate('/medical-records')} className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Records
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">{record.title}</h2>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-sm text-gray-600 mb-1">Date</p>
            <p className="font-semibold text-gray-900">{record.date}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Doctor</p>
            <p className="font-semibold text-gray-900">{record.doctor}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Type</p>
            <p className="font-semibold text-gray-900">{record.type}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Results Summary</h3>
          <p className="text-gray-700 mb-4">All test results are within normal range.</p>
          <ul className="space-y-2">
            <li className="flex justify-between"><span className="text-gray-600">Hemoglobin:</span> <span className="font-medium">14.5 g/dL</span></li>
            <li className="flex justify-between"><span className="text-gray-600">White Blood Cells:</span> <span className="font-medium">7,500/μL</span></li>
            <li className="flex justify-between"><span className="text-gray-600">Platelets:</span> <span className="font-medium">250,000/μL</span></li>
          </ul>
        </div>

        <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition">
          Download Full Report
        </button>
      </div>
    </DashboardLayout>
  )
}

