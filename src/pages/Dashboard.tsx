
import { Calendar, Activity, CheckCircle, Clock, FileText, XCircle } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';

const Dashboard = () => {
  // Mock Data
  const user = { name: 'Rahul', bloodGroup: 'O+' };
  const isEligible = true;
  
  const stats = [
    { label: 'Total Donations', value: '3', icon: Activity },
    { label: 'Lives Impacted', value: '9', icon: CheckCircle },
    { label: 'Last Donated', value: 'March 2026', icon: Clock },
  ];

  const upcomingAppointments = [
    { id: 1, hospital: 'Apollo Hospital', date: '15 June, 2026', time: '10:00 AM', status: 'Upcoming' }
  ];

  const donationHistory = [
    { id: 1, hospital: 'Fortis Escorts', date: '10 March, 2026', bloodGroup: 'O+' },
    { id: 2, hospital: 'Max Super Speciality', date: '05 Nov, 2025', bloodGroup: 'O+' },
  ];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Welcome & Eligibility Banner */}
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        <div className="card flex-1 bg-primary text-white border-none shadow-lg shadow-primary/20">
          <h1 className="text-3xl font-bold mb-2">Hello, {user.name} 👋</h1>
          <p className="text-primary-light text-lg">Your blood group: <span className="font-bold text-white bg-white/20 px-2 py-1 rounded ml-1">{user.bloodGroup}</span></p>
        </div>
        
        <div className="card flex-1 flex flex-col justify-center items-center text-center">
          {isEligible ? (
            <>
              <div className="bg-green-100 text-green-700 p-4 rounded-full mb-3">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-green-700">You are eligible to donate!</h2>
              <p className="text-text-muted mt-1">Thank you for being a lifesaver.</p>
            </>
          ) : (
            <>
              <div className="bg-red-100 text-red-700 p-4 rounded-full mb-3">
                <Clock className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-red-700">Not eligible right now</h2>
              <p className="text-text-muted mt-1">Next eligible date: Aug 15, 2026 (65 days left)</p>
            </>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="card flex items-center p-6 hover:-translate-y-1 transition-transform duration-300 cursor-default">
            <div className="p-4 rounded-full bg-primary-bg text-primary mr-4">
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-text-muted text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-text-dark">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-border-light bg-gray-50 flex items-center gap-2">
            <Calendar className="text-primary w-5 h-5" />
            <h3 className="text-lg font-bold">Upcoming Appointments</h3>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map(app => (
                  <div key={app.id} className="border border-border-light rounded-lg p-4 flex justify-between items-center bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <h4 className="font-bold text-text-dark">{app.hospital}</h4>
                      <p className="text-text-muted text-sm mt-1">{app.date} • {app.time}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="badge-green">{app.status}</span>
                      <button className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1 transition-colors">
                        <XCircle className="w-4 h-4" /> Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="No upcoming appointments." />
            )}
          </div>
        </div>

        {/* Donation History */}
        <div className="card p-0 overflow-hidden">
          <div className="p-6 border-b border-border-light bg-gray-50 flex items-center gap-2">
            <Activity className="text-primary w-5 h-5" />
            <h3 className="text-lg font-bold">Donation History</h3>
          </div>
          <div className="overflow-x-auto">
            {donationHistory.length > 0 ? (
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-text-muted text-sm">
                  <tr>
                    <th className="px-6 py-4 font-medium">Hospital</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Group</th>
                    <th className="px-6 py-4 font-medium">Certificate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {donationHistory.map(hist => (
                    <tr key={hist.id} className="hover:bg-primary-bg/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-text-dark">{hist.hospital}</td>
                      <td className="px-6 py-4 text-text-muted">{hist.date}</td>
                      <td className="px-6 py-4">
                        <span className="badge-blood">{hist.bloodGroup}</span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                          <FileText className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-6">
                <EmptyState message="No donation history found." />
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
