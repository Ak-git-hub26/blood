export type Role = 'donor' | 'admin';
export type Gender = 'Male' | 'Female' | 'Other';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type AppointmentStatus = 'booked' | 'completed' | 'cancelled';

export interface UserProfile {
  id: string;
  role: Role;
  full_name: string;
  phone: string;
  age: number;
  weight: number;
  blood_group: BloodGroup;
  gender: Gender;
  city: string;
  state: string;
  pincode: string;
  last_donated_date: string | null; // ISO string
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  timings: string;
  capacity: number;
  active: boolean;
}

export interface BloodStock {
  id: string;
  hospital_id: string;
  blood_group: BloodGroup;
  units: number;
}

export interface Appointment {
  id: string;
  hospital_id: string;
  donor_id: string;
  appointment_date: string; // ISO string
  time_slot: string;
  status: AppointmentStatus;
  notes?: string;
}
