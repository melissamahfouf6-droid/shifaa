export type UserRole = 'patient' | 'doctor';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  bloodType?: string;
  allergies?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relation: string;
  };
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  licenseNumber: string;
  yearsOfExperience: number;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  bio: string;
  education: Education[];
  certifications: string[];
  languages: string[];
  clinicName: string;
  clinicAddress: string;
  clinicPhone: string;
  workingHours: WorkingHours[];
  isVerified: boolean;
  isAvailableToday: boolean;
  nextAvailable?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface WorkingHours {
  day: string;
  startTime: string;
  endTime: string;
  isOff: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  isAvailable: boolean;
  isSelected?: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctor: Doctor;
  patient?: Patient;
  date: string;
  time: string;
  type: 'in-person' | 'video';
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reason: string;
  symptoms?: string;
  notes?: string;
  fee: number;
  prescription?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar?: string;
  doctorId: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export interface Specialization {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  color: string;
  doctorCount: number;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'appointment' | 'reminder' | 'message' | 'system';
  isRead: boolean;
  createdAt: string;
  data?: Record<string, string>;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  title: string;
  type: 'lab_result' | 'prescription' | 'imaging' | 'report';
  date: string;
  doctorName: string;
  fileUrl?: string;
  notes?: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  PatientApp: undefined;
  DoctorApp: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type PatientTabParamList = {
  الرئيسية: undefined;
  المواعيد: undefined;
  الرسائل: undefined;
  السجلات: undefined;
  الملف: undefined;
};

export type PatientStackParamList = {
  PatientTabs: { screen?: string } | undefined;
  DoctorsList: { specialization?: string; title?: string };
  DoctorProfile: { doctor: Doctor };
  BookAppointment: { doctor: Doctor };
  AppointmentDetails: { appointment: Appointment };
  Notifications: undefined;
  EditProfile: undefined;
  BookingSuccess: { appointment: Appointment };
  PaymentMethods: undefined;
  Language: undefined;
  Privacy: undefined;
  Help: undefined;
  About: undefined;
  SymptomChecker: undefined;
  AIChat: undefined;
  MedicationTracker: undefined;
  Emergency: undefined;
  FamilyHealth: undefined;
  Subscription: { source?: string } | undefined;
};
