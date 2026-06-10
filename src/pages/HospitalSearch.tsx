import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Phone, CalendarCheck, Map } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';

// Mock Data
const MOCK_HOSPITALS = [
  {
    id: '1',
    name: 'Apollo Hospital',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 22 1234 5678',
    bloodGroups: ['O+', 'B+', 'A+'],
    slots: 8,
    openNow: true,
  },
  {
    id: '2',
    name: 'Fortis Escorts',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110001',
    phone: '+91 11 8765 4321',
    bloodGroups: ['AB-', 'O-', 'B-'],
    slots: 3,
    openNow: true,
  },
];

const HospitalSearch = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [hospitals] = useState(MOCK_HOSPITALS);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Map className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
          <input
            type="text"
            placeholder="Search by city, state or pincode..."
            className="input-field pl-12 py-3 text-lg w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="w-full md:w-64">
          <select className="input-field py-3 text-lg h-full">
            <option value="">Blood Group Filter ▼</option>
            <option value="O+">O+</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
          </select>
        </div>
        <button className="btn-primary py-3 px-8 text-lg flex items-center justify-center gap-2">
          <Search className="w-5 h-5" /> Search
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar (Filters) */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-6">
          <div className="card p-5 space-y-6">
            <h3 className="font-bold text-lg border-b border-border-light pb-2">Filters</h3>
            
            <div>
              <label className="label">State</label>
              <select className="input-field">
                <option value="">All States</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Delhi">Delhi</option>
              </select>
            </div>

            <div>
              <label className="label">City</label>
              <input type="text" className="input-field" placeholder="Enter city" />
            </div>

            <div>
              <label className="label mb-2">Blood Group Availability</label>
              <div className="grid grid-cols-2 gap-2">
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(bg => (
                  <label key={bg} className="flex items-center gap-2">
                    <input type="checkbox" className="text-primary rounded focus:ring-primary h-4 w-4" />
                    <span className="text-sm font-medium">{bg}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light">
              <span className="font-medium">Open Now</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-light rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Hospital Cards Grid */}
        <div className="flex-1">
          {hospitals.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {hospitals.map(hospital => (
                <div key={hospital.id} className="card flex flex-col h-full hover:border-primary-light transition-colors group">
                  <div className="flex-grow">
                    <h2 className="text-xl font-bold text-text-dark mb-2 group-hover:text-primary transition-colors">{hospital.name}</h2>
                    <div className="space-y-2 mb-4 text-text-muted">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary" />
                        <span>{hospital.city}, {hospital.state} — {hospital.pincode}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                        <span>{hospital.phone}</span>
                      </p>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Available Blood Groups:</p>
                      <div className="flex flex-wrap gap-2">
                        {hospital.bloodGroups.map(bg => (
                          <span key={bg} className="badge-blood">{bg}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border-light flex items-center justify-between">
                    <p className="text-green-600 font-semibold text-sm">
                      Slots Available Today: {hospital.slots}
                    </p>
                    <button 
                      onClick={() => navigate(`/hospital/${hospital.id}`)}
                      className="btn-primary flex items-center gap-2 py-2 px-4"
                    >
                      <CalendarCheck className="w-4 h-4" /> Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <EmptyState message="No hospitals found in your area." />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalSearch;
