import axiosInstance from './axiosInstance';
import type { Accommodation, AccommodationShort, AccommodationCategory, AccommodationRequest, Page } from '../types';

export const accommodationRepository = {
  findAll(page = 0, size = 10, category?: AccommodationCategory): Promise<Page<AccommodationShort>> {
    return axiosInstance
      .get('/api/accommodations', { params: { page, size, category } })
      .then((r) => r.data);
  },

  findById(id: number): Promise<Accommodation> {
    return axiosInstance.get(`/api/accommodations/${id}`).then((r) => r.data);
  },

  create(data: AccommodationRequest): Promise<Accommodation> {
    return axiosInstance.post('/api/accommodations', data).then((r) => r.data);
  },

  update(id: number, data: AccommodationRequest): Promise<Accommodation> {
    return axiosInstance.put(`/api/accommodations/${id}`, data).then((r) => r.data);
  },

  delete(id: number): Promise<void> {
    return axiosInstance.delete(`/api/accommodations/${id}`).then(() => undefined);
  },
};
