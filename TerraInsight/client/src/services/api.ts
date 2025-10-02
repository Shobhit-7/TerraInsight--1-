import axios from 'axios';
import { SatelliteData, AnalyticsResult, APIResponse, MapBounds } from '@shared/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth tokens (if needed)
api.interceptors.request.use((config) => {
  // Add auth token if available
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const satelliteDataApi = {
  getSatelliteData: async (filters?: {
    bounds?: MapBounds;
    startDate?: string;
    endDate?: string;
    dataType?: string;
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<SatelliteData[]>> => {
    const params = new URLSearchParams();

    if (filters?.bounds) {
      params.append('bounds', JSON.stringify(filters.bounds));
    }
    if (filters?.startDate) {
      params.append('startDate', filters.startDate);
    }
    if (filters?.endDate) {
      params.append('endDate', filters.endDate);
    }
    if (filters?.dataType) {
      params.append('dataType', filters.dataType);
    }
    if (filters?.limit) {
      params.append('limit', filters.limit.toString());
    }
    if (filters?.offset) {
      params.append('offset', filters.offset.toString());
    }

    const response = await api.get(`/api/satellite-data?${params.toString()}`);
    return response.data;
  },

  uploadSatelliteData: async (file: File, metadata: any): Promise<APIResponse<SatelliteData>> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('metadata', JSON.stringify(metadata));

    const response = await api.post('/api/satellite-data/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const analyticsApi = {
  getAnalytics: async (filters?: {
    type?: string;
    bounds?: MapBounds;
    confidence?: number;
  }): Promise<APIResponse<AnalyticsResult[]>> => {
    const params = new URLSearchParams();

    if (filters?.type) {
      params.append('type', filters.type);
    }
    if (filters?.bounds) {
      params.append('bounds', JSON.stringify(filters.bounds));
    }
    if (filters?.confidence) {
      params.append('confidence', filters.confidence.toString());
    }

    const response = await api.get(`/api/analytics?${params.toString()}`);
    return response.data;
  },

  createAnalysis: async (
    satelliteDataIds: string[],
    analysisType: string,
    parameters: any
  ): Promise<APIResponse<AnalyticsResult>> => {
    const response = await api.post('/api/analytics/analyze', {
      satelliteDataIds,
      analysisType,
      parameters,
    });
    return response.data;
  },
};

export const processingApi = {
  getProcessingJobs: async (filters?: {
    status?: string;
    limit?: number;
    offset?: number;
  }) => {
    const params = new URLSearchParams();

    if (filters?.status) {
      params.append('status', filters.status);
    }
    if (filters?.limit) {
      params.append('limit', filters.limit.toString());
    }
    if (filters?.offset) {
      params.append('offset', filters.offset.toString());
    }

    const response = await api.get(`/api/processing/jobs?${params.toString()}`);
    return response.data;
  },

  createProcessingJob: async (jobData: {
    name: string;
    inputData: SatelliteData[];
    processingType: string;
    parameters?: any;
  }) => {
    const response = await api.post('/api/processing/jobs', jobData);
    return response.data;
  },
};

export default api;
