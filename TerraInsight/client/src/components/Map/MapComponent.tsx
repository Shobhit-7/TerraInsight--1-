import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { SatelliteData, AnalyticsResult, MapViewState } from '@shared/types';
import { formatCoordinate, formatTimestamp } from '@shared/utils';
import 'leaflet/dist/leaflet.css';
import './MapComponent.css';

// Fix Leaflet default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  viewState: MapViewState;
  onViewStateChange: (viewState: MapViewState) => void;
  selectedData: SatelliteData | null;
  analyticsResults: AnalyticsResult[];
  onDataSelect: (data: SatelliteData) => void;
}

// Custom hook to handle map events
function MapEvents({ onViewStateChange }: { onViewStateChange: (viewState: MapViewState) => void }) {
  const map = useMap();

  useEffect(() => {
    const handleMoveEnd = () => {
      const center = map.getCenter();
      const zoom = map.getZoom();
      const bounds = map.getBounds();

      onViewStateChange({
        center: { latitude: center.lat, longitude: center.lng },
        zoom,
        bounds: {
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest(),
        },
      });
    };

    map.on('moveend', handleMoveEnd);
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, onViewStateChange]);

  return null;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  viewState,
  onViewStateChange,
  selectedData,
  analyticsResults,
  onDataSelect,
}) => {
  const mapRef = useRef<L.Map>(null);

  // Mock satellite data for demonstration
  const mockSatelliteData: SatelliteData[] = [
    {
      id: '1',
      name: 'Sentinel-2A_NYC_001',
      timestamp: '2024-01-01T12:00:00Z',
      location: { latitude: 40.7128, longitude: -74.0060 },
      imageUrl: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Satellite+Data',
      metadata: { satellite: 'Sentinel-2A', cloudCover: 15 },
    },
    {
      id: '2',
      name: 'Landsat-8_NYC_002',
      timestamp: '2024-01-02T14:30:00Z',
      location: { latitude: 40.7589, longitude: -73.9851 },
      imageUrl: 'https://via.placeholder.com/300x200/7b68ee/ffffff?text=Satellite+Data',
      metadata: { satellite: 'Landsat-8', cloudCover: 8 },
    },
  ];

  const satelliteIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  const analyticsIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <div className="map-component">
      <MapContainer
        center={[viewState.center.latitude, viewState.center.longitude]}
        zoom={viewState.zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <MapEvents onViewStateChange={onViewStateChange} />

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Satellite Data Markers */}
        {mockSatelliteData.map((data) => (
          <Marker
            key={data.id}
            position={[data.location.latitude, data.location.longitude]}
            icon={satelliteIcon}
            eventHandlers={{
              click: () => onDataSelect(data),
            }}
          >
            <Popup>
              <div className="popup-content">
                <h3>{data.name}</h3>
                <p><strong>Time:</strong> {formatTimestamp(data.timestamp)}</p>
                <p><strong>Location:</strong> {formatCoordinate(data.location.latitude, 'lat')}, {formatCoordinate(data.location.longitude, 'lng')}</p>
                <p><strong>Satellite:</strong> {data.metadata.satellite}</p>
                <p><strong>Cloud Cover:</strong> {data.metadata.cloudCover}%</p>
                <button onClick={() => onDataSelect(data)}>
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Analytics Results Markers */}
        {analyticsResults.map((result) => (
          <Marker
            key={result.id}
            position={[result.location.latitude, result.location.longitude]}
            icon={analyticsIcon}
          >
            <Popup>
              <div className="popup-content">
                <h3>{result.title}</h3>
                <p>{result.description}</p>
                <p><strong>Type:</strong> {result.type}</p>
                <p><strong>Confidence:</strong> {(result.confidence * 100).toFixed(1)}%</p>
                {result.area && <p><strong>Area:</strong> {result.area.toFixed(2)} km²</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
