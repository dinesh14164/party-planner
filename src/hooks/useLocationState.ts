import { useState, useCallback } from 'react';
import type { PartyLocation } from '../types/location';

export function useLocationState(initialLocation?: PartyLocation | null) {
  const [location, setLocation] = useState<PartyLocation | null>(
    initialLocation || null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateLocation = useCallback((newLocation: PartyLocation | null) => {
    setLocation(newLocation);
    setError(null);
  }, []);

  const setLoadingState = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const setErrorState = useCallback((errorMessage: string | null) => {
    setError(errorMessage);
  }, []);

  const clearLocation = useCallback(() => {
    setLocation(null);
    setError(null);
  }, []);

  return {
    location,
    isLoading,
    error,
    updateLocation,
    setLoadingState,
    setErrorState,
    clearLocation,
  };
}
