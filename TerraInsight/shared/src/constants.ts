export const MAP_CONFIG = {
  DEFAULT_CENTER: { latitude: 40.7128, longitude: -74.0060 }, // New York
  DEFAULT_ZOOM: 10,
  MIN_ZOOM: 2,
  MAX_ZOOM: 18,
  TILE_SIZE: 256,
} as const;

export const DATA_TYPES = {
  VEGETATION: 'vegetation',
  URBAN: 'urban',
  WATER: 'water',
  DEFORESTATION: 'deforestation',
  CLIMATE: 'climate',
} as const;

export const PROCESSING_STATUS = {
  PENDING: 'pending',
  RUNNING: 'running',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  ANALYST: 'analyst',
  VIEWER: 'viewer',
} as const;

export const API_ENDPOINTS = {
  SATELLITE_DATA: '/api/satellite-data',
  ANALYTICS: '/api/analytics',
  PROCESSING: '/api/processing',
  MAPS: '/api/maps',
  USER: '/api/user',
} as const;

export const MAP_LAYERS = {
  SATELLITE: {
    id: 'satellite',
    name: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  },
  TERRAIN: {
    id: 'terrain',
    name: 'Terrain',
    url: 'https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}.png',
  },
  STREET: {
    id: 'street',
    name: 'Street',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  },
} as const;

export const SUPPORTED_FILE_TYPES = [
  '.tiff',
  '.tif',
  '.jp2',
  '.png',
  '.jpg',
  '.jpeg',
  '.geojson',
  '.kml',
  '.shp',
] as const;

export const ANALYSIS_CONFIDENCE_LEVELS = {
  LOW: 0.6,
  MEDIUM: 0.75,
  HIGH: 0.9,
} as const;
