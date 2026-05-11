import axiosInstance from './axiosInstance';
import type { Country } from '../types';

export const countryRepository = {
  findAll(): Promise<Country[]> {
    return axiosInstance.get('/api/countries').then((r) => r.data);
  },

  findById(id: number): Promise<Country> {
    return axiosInstance.get(`/api/countries/${id}`).then((r) => r.data);
  },
};
