import { useState, useEffect } from 'react';
import { hostRepository } from '../api/hostRepository';
import type { Host } from '../types';

export function useHosts() {
  const [data, setData] = useState<Host[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    hostRepository
      .findAll()
      .then(setData)
      .catch(() => setError('Failed to load hosts.'))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
