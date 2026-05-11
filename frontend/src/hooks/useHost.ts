import { useState, useEffect } from 'react';
import { hostRepository } from '../api/hostRepository';
import type { Host } from '../types';

export function useHost(id: number) {
  const [data, setData] = useState<Host | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    hostRepository
      .findById(id)
      .then(setData)
      .catch(() => setError('Failed to load host.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}
