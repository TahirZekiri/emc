import { useState, useEffect, useCallback } from 'react';
import { hostRepository } from '../api/hostRepository';
import type { Host, HostRequest } from '../types';

export function useHosts() {
  const [data, setData] = useState<Host[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    hostRepository
      .findAll()
      .then(setData)
      .catch(() => setError('Failed to load hosts.'))
      .finally(() => setLoading(false));
  }, [tick]);

  const create = async (req: HostRequest): Promise<void> => {
    await hostRepository.create(req);
    refetch();
  };

  const update = async (id: number, req: HostRequest): Promise<void> => {
    await hostRepository.update(id, req);
    refetch();
  };

  const remove = async (id: number): Promise<void> => {
    await hostRepository.delete(id);
    refetch();
  };

  return { data, loading, error, create, update, remove };
}
