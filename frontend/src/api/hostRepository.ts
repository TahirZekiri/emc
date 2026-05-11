import axiosInstance from './axiosInstance';
import type { Host } from '../types';

export const hostRepository = {
  findAll(): Promise<Host[]> {
    return axiosInstance.get('/api/hosts').then((r) => r.data);
  },

  findById(id: number): Promise<Host> {
    return axiosInstance.get(`/api/hosts/${id}`).then((r) => r.data);
  },
};
