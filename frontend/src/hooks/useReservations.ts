import { useEffect, useState, useCallback } from 'react';
import { reservationRepository } from '../api/reservationRepository';
import type { Reservation } from '../types';

export function useReservations() {
  const [data, setData] = useState<Reservation[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    reservationRepository
      .findAll()
      .then(setData)
      .catch(() => setError('Failed to load reservations.'))
      .finally(() => setLoading(false));
  }, [tick]);

  return { data, loading, error, refetch };
}
