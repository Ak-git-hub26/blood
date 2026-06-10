import { useState } from 'react';

import { MapPin, Phone, Clock, ShieldCheck, HeartPulse, Building } from 'lucide-react';

const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

const HospitalDetail = () => {

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Mock Data
  const hospital = {
    name: 'Apollo Hospital',
    address: 'Sector 15, CBD Belapur',
    city: 'Navi Mumbai',
    state: 'Maharashtra',
    pincode: '400614',
    phone: '+91 22 1234 5678',
    timings: '09:00 AM - 06:00 PM',
    bloodGroups: ['O+', 'A+', 'B+', 'AB+'],
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Hospital Info */}
        <div className="flex-1 space-y-8">
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-dark mb-4">{hospital.name}</h1>
                <div className="space-y-3 text-text-muted text-lg">
                  <p className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" />
                    <span>{hospital.address}, {hospital.city}, {hospital.state} — {hospital.pincode}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-primary" />
                    <span>{hospital.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-primary" />
                    <span>Open Today: {hospital.timings}</span>
                  </p>
                </div>
              </div>
              <div className="hidden sm:block">
                <Building className="w-24 h-24 text-primary-light/50" />
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border-light">
              <h3 className="text-xl font-bold mb-4">Currently Needed Blood Groups</h3>
              <div className="flex flex-wrap gap-3">
                {hospital.bloodGroups.map(bg => (
                  <span key={bg} className="badge-blood text-lg px-4 py-2">{bg}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-primary-bg/50 border-none">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-primary">
              <HeartPulse className="w-6 h-6" /> Why donate here?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="bg-white p-3 rounded-full h-fit shadow-sm">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-text-dark mb-1">State-of-the-art Equipment</h4>
                  <p className="text-sm text-text-muted">Painless and safe donation process using the latest sterile equipment.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-white p-3 rounded-full h-fit shadow-sm">
                  <HeartPulse className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-text-dark mb-1">Expert Medical Staff</h4>
                  <p className="text-sm text-text-muted">Highly trained professionals to ensure your comfort and safety.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Booking Card */}
        <div className="w-full lg:w-[400px]">
          <div className="card sticky top-24">
            <h2 className="text-2xl font-bold text-text-dark mb-6">Book Appointment</h2>
            
            <form className="space-y-6">
              <div>
                <label className="label">Select Date</label>
                <input 
                  type="date" 
                  className="input-field" 
                  required 
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div>
                <label className="label mb-3">Select Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 text-sm font-medium rounded-btn border transition-colors ${
                        selectedTime === time 
                          ? 'bg-primary text-white border-primary' 
                          : 'bg-white border-border-light text-text-muted hover:border-primary-light hover:text-primary'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Your Blood Group</label>
                <input type="text" className="input-field bg-gray-50 cursor-not-allowed" value="O+" disabled />
                <p className="text-xs text-text-muted mt-1">Auto-filled from your profile</p>
              </div>

              <div>
                <label className="label">Additional Notes (Optional)</label>
                <textarea 
                  className="input-field" 
                  rows={3}
                  placeholder="Any medical conditions we should know about?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`w-full text-lg py-3 ${selectedDate && selectedTime ? 'btn-primary' : 'btn-disabled'}`}
                disabled={!selectedDate || !selectedTime}
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HospitalDetail;
