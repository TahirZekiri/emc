import { useState, useEffect, useCallback } from 'react';
import { countryRepository } from '../api/countryRepository';
import type { Country, CountryRequest } from '../types';

export function useCountries() {
  const [data, setData] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    countryRepository
      .findAll()
      .then(setData)
      .catch(() => setError('Failed to load countries.'))
      .finally(() => setLoading(false));
  }, [tick]);

  const create = async (req: CountryRequest): Promise<void> => {
    await countryRepository.create(req);
    refetch();
  };

  const update = async (id: number, req: CountryRequest): Promise<void> => {
    await countryRepository.update(id, req);
    refetch();
  };

  const remove = async (id: number): Promise<void> => {
    await countryRepository.delete(id);
    refetch();
  };

  return { data, loading, error, create, update, remove };
}
