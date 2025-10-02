import { useState, useCallback } from 'react';
import { AnalyticsResult, MapBounds } from '@shared/types';
import { analyticsApi } from '../services/api';

interface UseAnalyticsFilters {
  type?: string;
  bounds?: MapBounds;
  confidence?: number;
}

export const useAnalytics = () => {
  const [data, setData] = useState<AnalyticsResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async (filters?: UseAnalyticsFilters) => {
    setLoading(true);
    setError(null);

    try {
      const response = await analyticsApi.getAnalytics(filters);
      setData(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  }, []);

  const createAnalysis = useCallback(async (
    satelliteDataIds: string[],
    analysisType: string,
    parameters: any
  ) => {
    setLoading(true);
    setError(null);

    try {
      const response = await analyticsApi.createAnalysis(
        satelliteDataIds,
        analysisType,
        parameters
      );
      // Add the new analysis result to the existing data
      setData(prevData => [...prevData, response.data]);
      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create analysis');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchAnalytics, createAnalysis };
};
