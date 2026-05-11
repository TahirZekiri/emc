import { useState, useEffect } from 'react';
import { countryRepository } from '../api/countryRepository';
import type { Country } from '../types';

export function useCountries() {
  const [data, setData] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    countryRepository
      .findAll()
      .then(setData)
      .catch(() => setError('Failed to load countries.'))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
