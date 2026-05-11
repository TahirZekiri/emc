import { useState, useEffect } from 'react';
import { accommodationRepository } from '../api/accommodationRepository';
import type { Accommodation } from '../types';

export function useAccommodation(id: number) {
  const [data, setData] = useState<Accommodation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    accommodationRepository
      .findById(id)
      .then(setData)
      .catch(() => setError('Failed to load accommodation.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}
