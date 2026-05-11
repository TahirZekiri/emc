import { useState, useEffect } from 'react';
import { countryRepository } from '../api/countryRepository';
import type { Country } from '../types';

export function useCountry(id: number) {
  const [data, setData] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    countryRepository
      .findById(id)
      .then(setData)
      .catch(() => setError('Failed to load country.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}
