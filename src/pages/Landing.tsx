import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, HeartPulse } from 'lucide-react';

const Landing = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('register');
  const navigate = useNavigate();

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for auth flow
    navigate('/dashboard');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      <div className="text-center mb-10">
        <HeartPulse className="w-16 h-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-text-dark mb-4">Give Blood, Save Lives.</h1>
        <p className="text-xl text-text-muted">Join the premium Indian healthcare network for blood donation.</p>
      </div>

      <div className="card max-w-2xl mx-auto p-0 overflow-hidden">
        <div className="flex border-b border-border-light">
          <button
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'login' ? 'bg-primary-bg text-primary border-b-2 border-primary' : 'text-text-muted hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'register' ? 'bg-primary-bg text-primary border-b-2 border-primary' : 'text-text-muted hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'register' ? (
            <form onSubmit={handleRegisterSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Full Name</label>
                  <input type="text" className="input-field" placeholder="Rahul Sharma" required />
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <input type="tel" className="input-field" placeholder="+91 9876543210" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" className="input-field" placeholder="rahul@example.com" required />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input type="password" className="input-field" placeholder="••••••••" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Age</label>
                  <input type="number" className="input-field" placeholder="25" min="18" max="65" required />
                </div>
                <div>
                  <label className="label">Weight (kg)</label>
                  <input type="number" className="input-field" placeholder="70" min="50" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Blood Group</label>
                  <select className="input-field" required>
                    <option value="">Select Blood Group</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Gender</label>
                  <div className="flex items-center space-x-4 mt-2">
                    <label className="flex items-center"><input type="radio" name="gender" value="Male" required className="mr-2 text-primary focus:ring-primary" /> Male</label>
                    <label className="flex items-center"><input type="radio" name="gender" value="Female" required className="mr-2 text-primary focus:ring-primary" /> Female</label>
                    <label className="flex items-center"><input type="radio" name="gender" value="Other" required className="mr-2 text-primary focus:ring-primary" /> Other</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="label">City</label>
                  <input type="text" className="input-field" placeholder="Mumbai" required />
                </div>
                <div>
                  <label className="label">State</label>
                  <input type="text" className="input-field" placeholder="Maharashtra" required />
                </div>
                <div>
                  <label className="label">Pincode</label>
                  <input type="text" className="input-field" placeholder="400001" required />
                </div>
              </div>

              <div className="bg-primary-light/20 border border-primary-light rounded-card p-4 flex items-start gap-3 mt-6">
                <Info className="text-primary w-6 h-6 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-primary font-medium">
                  You must be 18–65 years old, weigh above 50kg, and have not donated blood in the last 90 days.
                </p>
              </div>

              <button type="submit" className="w-full btn-primary text-lg py-3 mt-4">
                Create My Donor Account →
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-6 max-w-md mx-auto">
              <div>
                <label className="label">Email Address</label>
                <input type="email" className="input-field" placeholder="Enter your email" required />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="label mb-0">Password</label>
                  <a href="#" className="text-sm text-primary hover:underline">Forgot Password?</a>
                </div>
                <input type="password" className="input-field" placeholder="••••••••" required />
              </div>
              <button type="submit" className="w-full btn-primary text-lg py-3 mt-4">
                Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Landing;
