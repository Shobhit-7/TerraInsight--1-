import React, { useState } from 'react';
import { MapComponent } from './components/Map/MapComponent';
import { Header } from './components/Header/Header';
import { DataPanel } from './components/DataPanel/DataPanel';
import { AnalyticsPanel } from './components/AnalyticsPanel/AnalyticsPanel';
import { SatelliteData, AnalyticsResult, MapViewState } from '@shared/types';
import './styles/App.css';

function App() {
  const [selectedData, setSelectedData] = useState<SatelliteData | null>(null);
  const [analyticsResults, setAnalyticsResults] = useState<AnalyticsResult[]>([]);
  const [mapViewState, setMapViewState] = useState<MapViewState>({
    center: { latitude: 40.7128, longitude: -74.0060 },
    zoom: 10,
    bounds: {
      north: 40.8,
      south: 40.6,
      east: -73.9,
      west: -74.1,
    },
  });

  const handleDataSelect = (data: SatelliteData) => {
    setSelectedData(data);
  };

  const handleAnalyticsUpdate = (results: AnalyticsResult[]) => {
    setAnalyticsResults(results);
  };

  return (
    <div className="app">
      <Header />
      <div className="app-content">
        <div className="map-container">
          <MapComponent
            viewState={mapViewState}
            onViewStateChange={setMapViewState}
            selectedData={selectedData}
            analyticsResults={analyticsResults}
            onDataSelect={handleDataSelect}
          />
        </div>
        <div className="panels-container">
          <DataPanel
            selectedData={selectedData}
            onDataSelect={handleDataSelect}
            mapBounds={mapViewState.bounds}
          />
          <AnalyticsPanel
            analyticsResults={analyticsResults}
            onAnalyticsUpdate={handleAnalyticsUpdate}
            mapBounds={mapViewState.bounds}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
