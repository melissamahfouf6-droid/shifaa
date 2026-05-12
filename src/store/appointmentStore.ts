import { create } from 'zustand';
import { Appointment, Doctor } from '../types';
import { mockAppointments } from '../data/mockData';

interface BookingState {
  selectedDoctor: Doctor | null;
  selectedDate: string | null;
  selectedTime: string | null;
  appointmentType: 'in-person' | 'video';
  reason: string;
  symptoms: string;
}

interface AppointmentStore {
  appointments: Appointment[];
  bookingState: BookingState;
  setBookingDoctor: (doctor: Doctor) => void;
  setBookingDate: (date: string) => void;
  setBookingTime: (time: string) => void;
  setAppointmentType: (type: 'in-person' | 'video') => void;
  setReason: (reason: string) => void;
  setSymptoms: (symptoms: string) => void;
  resetBooking: () => void;
  addAppointment: (appointment: Appointment) => void;
  cancelAppointment: (id: string) => void;
}

const initialBookingState: BookingState = {
  selectedDoctor: null,
  selectedDate: null,
  selectedTime: null,
  appointmentType: 'in-person',
  reason: '',
  symptoms: '',
};

export const useAppointmentStore = create<AppointmentStore>((set) => ({
  appointments: mockAppointments,
  bookingState: initialBookingState,

  setBookingDoctor: (doctor) =>
    set((s) => ({ bookingState: { ...s.bookingState, selectedDoctor: doctor } })),

  setBookingDate: (date) =>
    set((s) => ({ bookingState: { ...s.bookingState, selectedDate: date, selectedTime: null } })),

  setBookingTime: (time) =>
    set((s) => ({ bookingState: { ...s.bookingState, selectedTime: time } })),

  setAppointmentType: (type) =>
    set((s) => ({ bookingState: { ...s.bookingState, appointmentType: type } })),

  setReason: (reason) =>
    set((s) => ({ bookingState: { ...s.bookingState, reason } })),

  setSymptoms: (symptoms) =>
    set((s) => ({ bookingState: { ...s.bookingState, symptoms } })),

  resetBooking: () => set({ bookingState: initialBookingState }),

  addAppointment: (appointment) =>
    set((s) => ({ appointments: [appointment, ...s.appointments] })),

  cancelAppointment: (id) =>
    set((s) => ({
      appointments: s.appointments.map((a) =>
        a.id === id ? { ...a, status: 'cancelled' as const } : a
      ),
    })),
}));
