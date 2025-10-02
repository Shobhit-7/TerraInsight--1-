export interface GeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface SatelliteData {
  id: string;
  name: string;
  timestamp: string;
  location: GeoLocation;
  imageUrl?: string;
  metadata: Record<string, any>;
}

export interface AnalyticsResult {
  id: string;
  type: 'vegetation' | 'urban' | 'water' | 'deforestation' | 'climate';
  title: string;
  description: string;
  confidence: number;
  location: GeoLocation;
  area?: number;
  timestamp: string;
  data: Record<string, any>;
}

export interface MapLayer {
  id: string;
  name: string;
  type: 'satellite' | 'terrain' | 'street' | 'hybrid';
  url: string;
  visible: boolean;
  opacity: number;
}

export interface DataSource {
  id: string;
  name: string;
  type: 'satellite' | 'aerial' | 'lidar' | 'radar';
  provider: string;
  resolution: number;
  bands: string[];
  temporalRange: {
    start: string;
    end: string;
  };
}

export interface ProcessingJob {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  createdAt: string;
  completedAt?: string;
  inputData: SatelliteData[];
  outputData?: AnalyticsResult[];
  error?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'analyst' | 'viewer';
  preferences: {
    defaultMapLayer: string;
    defaultZoom: number;
    defaultCenter: GeoLocation;
  };
}

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface MapViewState {
  center: GeoLocation;
  zoom: number;
  bounds: MapBounds;
}

export interface FilterOptions {
  dateRange: {
    start: string;
    end: string;
  };
  location?: MapBounds;
  dataTypes: string[];
  confidenceThreshold: number;
}
