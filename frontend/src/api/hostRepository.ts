import axiosInstance from './axiosInstance';
import type { Host, HostRequest } from '../types';

export const hostRepository = {
  findAll(): Promise<Host[]> {
    return axiosInstance.get('/api/hosts').then((r) => r.data);
  },

  findById(id: number): Promise<Host> {
    return axiosInstance.get(`/api/hosts/${id}`).then((r) => r.data);
  },

  create(data: HostRequest): Promise<Host> {
    return axiosInstance.post('/api/hosts', data).then((r) => r.data);
  },

  update(id: number, data: HostRequest): Promise<Host> {
    return axiosInstance.put(`/api/hosts/${id}`, data).then((r) => r.data);
  },

  delete(id: number): Promise<void> {
    return axiosInstance.delete(`/api/hosts/${id}`).then(() => undefined);
  },
};
