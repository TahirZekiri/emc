import { useState, useEffect } from 'react';
import { accommodationRepository } from '../api/accommodationRepository';
import type { AccommodationShort, AccommodationCategory, Page } from '../types';

export function useAccommodations(page: number, size: number, category?: AccommodationCategory) {
  const [data, setData] = useState<Page<AccommodationShort> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    accommodationRepository
      .findAll(page, size, category)
      .then(setData)
      .catch(() => setError('Failed to load accommodations.'))
      .finally(() => setLoading(false));
  }, [page, size, category]);

  return { data, loading, error };
}
