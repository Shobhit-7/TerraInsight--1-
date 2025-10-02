import { useState, useCallback } from 'react';
import { SatelliteData, MapBounds } from '@shared/types';
import { satelliteDataApi } from '../services/api';

interface UseSatelliteDataFilters {
  bounds?: MapBounds;
  startDate?: string;
  endDate?: string;
  dataType?: string;
}

export const useSatelliteData = () => {
  const [data, setData] = useState<SatelliteData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (filters?: UseSatelliteDataFilters) => {
    setLoading(true);
    setError(null);

    try {
      const response = await satelliteDataApi.getSatelliteData(filters);
      setData(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch satellite data');
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadData = useCallback(async (file: File, metadata: any) => {
    setLoading(true);
    setError(null);

    try {
      const response = await satelliteDataApi.uploadSatelliteData(file, metadata);
      setData(prevData => [...prevData, response.data]);
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload satellite data');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchData, uploadData };
};
