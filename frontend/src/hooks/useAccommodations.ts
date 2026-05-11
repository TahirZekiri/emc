import { useState, useEffect, useCallback } from 'react';
import { accommodationRepository } from '../api/accommodationRepository';
import type { AccommodationShort, AccommodationCategory, AccommodationRequest, Page } from '../types';

export function useAccommodations(page: number, size: number, category?: AccommodationCategory) {
  const [data, setData] = useState<Page<AccommodationShort> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    accommodationRepository
      .findAll(page, size, category)
      .then(setData)
      .catch(() => setError('Failed to load accommodations.'))
      .finally(() => setLoading(false));
  }, [page, size, category, tick]);

  const create = async (req: AccommodationRequest): Promise<void> => {
    await accommodationRepository.create(req);
    refetch();
  };

  const update = async (id: number, req: AccommodationRequest): Promise<void> => {
    await accommodationRepository.update(id, req);
    refetch();
  };

  const remove = async (id: number): Promise<void> => {
    await accommodationRepository.delete(id);
    refetch();
  };

  return { data, loading, error, create, update, remove };
}
