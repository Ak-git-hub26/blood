import { useState } from 'react';
import { LayoutDashboard, Building2, Calendar as CalendarIcon, Users, Droplets, Plus, Edit2, Trash2 } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('hospitals');

  // Mock Data
  const hospitals = [
    { id: 1, name: 'Apollo Hospital', city: 'Mumbai', state: 'Maharashtra', capacity: 50, active: true },
    { id: 2, name: 'Fortis Escorts', city: 'Delhi', state: 'Delhi', capacity: 30, active: true },
  ];

  const bloodStock = [
    { id: 1, hospital: 'Apollo Hospital', stock: { 'A+': 12, 'O+': 25, 'B+': 8, 'AB+': 4, 'A-': 2, 'O-': 5, 'B-': 1, 'AB-': 0 } }
  ];

  const appointments = [
    { id: 1, donor: 'Rahul Sharma', hospital: 'Apollo Hospital', date: '15 Jun 2026', group: 'O+', status: 'booked' }
  ];

  const SidebarItem = ({ icon: Icon, label, id }: { icon: any, label: string, id: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors font-medium ${
        activeTab === id 
          ? 'bg-primary text-white shadow-md shadow-primary/20' 
          : 'text-text-muted hover:bg-primary-bg hover:text-primary'
      }`}
    >
      <Icon className="w-5 h-5" /> {label}
    </button>
  );

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-border-light p-4 overflow-y-auto hidden md:block">
        <div className="space-y-2">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem id="hospitals" icon={Building2} label="Hospitals" />
          <SidebarItem id="appointments" icon={CalendarIcon} label="Appointments" />
          <SidebarItem id="donors" icon={Users} label="Donors" />
          <SidebarItem id="stock" icon={Droplets} label="Blood Stock" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8">
        
        {activeTab === 'hospitals' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-card shadow-sm border border-border-light">
              <h2 className="text-2xl font-bold text-text-dark">Manage Hospitals</h2>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-5 h-5" /> Add Hospital
              </button>
            </div>

            <div className="card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-text-muted text-sm border-b border-border-light">
                    <tr>
                      <th className="px-6 py-4 font-medium">Name</th>
                      <th className="px-6 py-4 font-medium">City</th>
                      <th className="px-6 py-4 font-medium">State</th>
                      <th className="px-6 py-4 font-medium">Capacity</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light">
                    {hospitals.map(h => (
                      <tr key={h.id} className="hover:bg-primary-bg/30 transition-colors bg-white">
                        <td className="px-6 py-4 font-bold text-text-dark">{h.name}</td>
                        <td className="px-6 py-4">{h.city}</td>
                        <td className="px-6 py-4">{h.state}</td>
                        <td className="px-6 py-4">{h.capacity} beds</td>
                        <td className="px-6 py-4">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked={h.active} />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                          </label>
                        </td>
                        <td className="px-6 py-4 flex justify-end gap-3">
                          <button className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-full transition-colors"><Edit2 className="w-4 h-4" /></button>
                          <button className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-full transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stock' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-card shadow-sm border border-border-light">
              <h2 className="text-2xl font-bold text-text-dark">Blood Stock Management</h2>
              <p className="text-text-muted mt-1">Monitor and update blood units across hospitals</p>
            </div>

            <div className="space-y-6">
              {bloodStock.map((stock, idx) => (
                <div key={idx} className="card">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-border-light pb-4">
                    <Building2 className="w-5 h-5 text-primary" /> {stock.hospital}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                    {Object.entries(stock.stock).map(([bg, units]) => (
                      <div key={bg} className="text-center p-4 bg-gray-50 rounded-lg border border-border-light hover:border-primary-light transition-colors group">
                        <div className="badge-blood text-lg mb-3 inline-block group-hover:bg-primary group-hover:text-white transition-colors">{bg}</div>
                        <input 
                          type="number" 
                          defaultValue={units} 
                          className="w-full text-center font-bold text-xl bg-transparent border-b-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                        />
                        <span className="text-xs text-text-muted uppercase tracking-wider mt-2 block">Units</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-card shadow-sm border border-border-light flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-2xl font-bold text-text-dark">Appointments</h2>
              <div className="flex gap-4">
                <input type="date" className="input-field py-2" />
                <select className="input-field py-2">
                  <option value="">All Statuses</option>
                  <option value="booked">Booked</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="card p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-text-muted text-sm border-b border-border-light">
                    <tr>
                      <th className="px-6 py-4 font-medium">Donor Name</th>
                      <th className="px-6 py-4 font-medium">Hospital</th>
                      <th className="px-6 py-4 font-medium">Date</th>
                      <th className="px-6 py-4 font-medium">Group</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light">
                    {appointments.map(app => (
                      <tr key={app.id} className="hover:bg-primary-bg/30 transition-colors bg-white">
                        <td className="px-6 py-4 font-bold text-text-dark">{app.donor}</td>
                        <td className="px-6 py-4">{app.hospital}</td>
                        <td className="px-6 py-4">{app.date}</td>
                        <td className="px-6 py-4"><span className="badge-blood">{app.group}</span></td>
                        <td className="px-6 py-4">
                          <select className="input-field py-1 text-sm bg-gray-50" defaultValue={app.status}>
                            <option value="booked">Booked</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-primary hover:underline font-medium text-sm">Update</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Admin;
