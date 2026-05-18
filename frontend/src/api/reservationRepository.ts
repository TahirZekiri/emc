import axiosInstance from './axiosInstance';
import type { Reservation } from '../types';

export const reservationRepository = {
  findAll(): Promise<Reservation[]> {
    return axiosInstance.get('/api/reservations').then((r) => r.data);
  },

  reserve(accommodationId: number): Promise<Reservation> {
    return axiosInstance.post(`/api/reservations/${accommodationId}`).then((r) => r.data);
  },
};
