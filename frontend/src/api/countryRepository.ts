import axiosInstance from './axiosInstance';
import type { Country, CountryRequest } from '../types';

export const countryRepository = {
  findAll(): Promise<Country[]> {
    return axiosInstance.get('/api/countries').then((r) => r.data);
  },

  findById(id: number): Promise<Country> {
    return axiosInstance.get(`/api/countries/${id}`).then((r) => r.data);
  },

  create(data: CountryRequest): Promise<Country> {
    return axiosInstance.post('/api/countries', data).then((r) => r.data);
  },

  update(id: number, data: CountryRequest): Promise<Country> {
    return axiosInstance.put(`/api/countries/${id}`, data).then((r) => r.data);
  },

  delete(id: number): Promise<void> {
    return axiosInstance.delete(`/api/countries/${id}`).then(() => undefined);
  },
};
