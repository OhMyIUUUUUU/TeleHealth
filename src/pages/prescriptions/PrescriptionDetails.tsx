import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_PRESCRIPTIONS } from '../../data/mockData'

export const PrescriptionDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const prescription = MOCK_PRESCRIPTIONS.find(rx => rx.id === id)

  if (!prescription) {
    return (
      <DashboardLayout>
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
          <p className="text-gray-600">Prescription not found</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-8">
        <button onClick={() => navigate('/prescriptions')} className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Prescriptions
        </button>

        <div className="flex items-center space-x-4 mb-8">
          <div className="w-20 h-20 bg-pink-100 rounded-2xl flex items-center justify-center">
            <span className="text-4xl">💊</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{prescription.medication}</h2>
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full mt-2">
              Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-sm text-gray-600 mb-1">Dosage</p>
            <p className="font-semibold text-gray-900">{prescription.dosage}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Frequency</p>
            <p className="font-semibold text-gray-900">{prescription.frequency}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Duration</p>
            <p className="font-semibold text-gray-900">{prescription.duration}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Prescribed by</p>
            <p className="font-semibold text-gray-900">{prescription.doctor}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Date Prescribed</p>
            <p className="font-semibold text-gray-900">{prescription.date}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Refills Remaining</p>
            <p className="font-semibold text-blue-600">{prescription.refills} refills</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition">
            Request Refill
          </button>
          <button className="flex-1 px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border-2 border-gray-200 transition">
            Download Prescription
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}

