import { SatelliteData, GeoLocation, MapBounds } from '@shared/types';
import { generateId } from '@shared/utils';

interface SatelliteDataFilters {
  bounds?: MapBounds;
  startDate?: string;
  endDate?: string;
  dataType?: string;
  limit: number;
  offset: number;
}

export class SatelliteDataService {
  private satelliteData: SatelliteData[] = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    // Generate mock satellite data for demonstration
    this.satelliteData = [
      {
        id: generateId(),
        name: 'Sentinel-2A_20240101_NYC',
        timestamp: '2024-01-01T12:00:00Z',
        location: { latitude: 40.7128, longitude: -74.0060 },
        imageUrl: 'https://via.placeholder.com/512x512/4a90e2/ffffff?text=Satellite+Image+1',
        metadata: {
          satellite: 'Sentinel-2A',
          cloudCover: 15,
          resolution: 10,
          bands: ['B02', 'B03', 'B04', 'B08'],
        },
      },
      {
        id: generateId(),
        name: 'Landsat-8_20240102_NYC',
        timestamp: '2024-01-02T14:30:00Z',
        location: { latitude: 40.7589, longitude: -73.9851 },
        imageUrl: 'https://via.placeholder.com/512x512/7b68ee/ffffff?text=Satellite+Image+2',
        metadata: {
          satellite: 'Landsat-8',
          cloudCover: 8,
          resolution: 30,
          bands: ['B2', 'B3', 'B4', 'B5'],
        },
      },
      {
        id: generateId(),
        name: 'MODIS_20240103_NYC',
        timestamp: '2024-01-03T10:15:00Z',
        location: { latitude: 40.6892, longitude: -74.0445 },
        imageUrl: 'https://via.placeholder.com/512x512/50c878/ffffff?text=Satellite+Image+3',
        metadata: {
          satellite: 'MODIS',
          cloudCover: 25,
          resolution: 250,
          bands: ['Band1', 'Band2', 'Band3'],
        },
      },
    ];
  }

  async getSatelliteData(filters: SatelliteDataFilters): Promise<SatelliteData[]> {
    let filteredData = [...this.satelliteData];

    // Apply date filtering
    if (filters.startDate) {
      filteredData = filteredData.filter(
        item => new Date(item.timestamp) >= new Date(filters.startDate!)
      );
    }

    if (filters.endDate) {
      filteredData = filteredData.filter(
        item => new Date(item.timestamp) <= new Date(filters.endDate!)
      );
    }

    // Apply bounds filtering
    if (filters.bounds) {
      filteredData = filteredData.filter(item => 
        item.location.latitude >= filters.bounds!.south &&
        item.location.latitude <= filters.bounds!.north &&
        item.location.longitude >= filters.bounds!.west &&
        item.location.longitude <= filters.bounds!.east
      );
    }

    // Apply pagination
    return filteredData.slice(filters.offset, filters.offset + filters.limit);
  }

  async uploadSatelliteData(file: any, metadata: any): Promise<SatelliteData> {
    const newData: SatelliteData = {
      id: generateId(),
      name: file.name || 'uploaded_satellite_data',
      timestamp: new Date().toISOString(),
      location: metadata.location || { latitude: 0, longitude: 0 },
      imageUrl: file.url || 'https://via.placeholder.com/512x512/ff6b6b/ffffff?text=Uploaded+Image',
      metadata: {
        ...metadata,
        uploadedAt: new Date().toISOString(),
        fileSize: file.size,
      },
    };

    this.satelliteData.push(newData);
    return newData;
  }
}
