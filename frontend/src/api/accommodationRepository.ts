import axiosInstance from './axiosInstance';
import type { Accommodation, AccommodationShort, AccommodationCategory, Page } from '../types';

export const accommodationRepository = {
  findAll(page = 0, size = 10, category?: AccommodationCategory): Promise<Page<AccommodationShort>> {
    return axiosInstance
      .get('/api/accommodations', { params: { page, size, category } })
      .then((r) => r.data);
  },

  findById(id: number): Promise<Accommodation> {
    return axiosInstance.get(`/api/accommodations/${id}`).then((r) => r.data);
  },
};
