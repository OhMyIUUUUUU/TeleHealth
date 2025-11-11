import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'
import { MOCK_PRESCRIPTIONS } from '../../data/mockData'

export const Prescriptions = () => {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">My Prescriptions</h2>
          <p className="text-gray-600 mb-8">Manage your medications</p>

          <div className="space-y-4">
            {MOCK_PRESCRIPTIONS.map((rx) => (
              <div key={rx.id} className="border border-gray-200 rounded-2xl p-6 hover:border-green-500 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center">
                      <span className="text-3xl">💊</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{rx.medication}</h4>
                      <p className="text-sm text-gray-600 mb-2">{rx.dosage} - {rx.frequency}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Prescribed: {rx.date}</span>
                        <span className="text-blue-600 font-medium">{rx.refills} refills left</span>
                      </div>
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full mt-2">
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => navigate(`/prescriptions/${rx.id}`)}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
                    >
                      View
                    </button>
                    <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-lg border border-gray-300 transition">
                      Refill
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

