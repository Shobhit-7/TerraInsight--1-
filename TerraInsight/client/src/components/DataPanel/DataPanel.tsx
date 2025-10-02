import React, { useState, useEffect } from 'react';
import { SatelliteData, MapBounds } from '@shared/types';
import { useSatelliteData } from '../../hooks/useSatelliteData';
import { formatTimestamp, formatFileSize } from '@shared/utils';
import './DataPanel.css';

interface DataPanelProps {
  selectedData: SatelliteData | null;
  onDataSelect: (data: SatelliteData) => void;
  mapBounds: MapBounds;
}

export const DataPanel: React.FC<DataPanelProps> = ({
  selectedData,
  onDataSelect,
  mapBounds,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: '',
  });

  const { data, loading, error, fetchData } = useSatelliteData();

  useEffect(() => {
    fetchData({
      bounds: mapBounds,
      startDate: dateRange.start,
      endDate: dateRange.end,
    });
  }, [mapBounds, dateRange, fetchData]);

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="data-panel">
      <div className="panel-header">
        <h2>Satellite Data</h2>
        <div className="data-count">{filteredData.length} datasets</div>
      </div>

      <div className="panel-content">
        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search datasets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="date-filters">
            <div className="date-input-group">
              <label>From:</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            <div className="date-input-group">
              <label>To:</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
          </div>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading satellite data...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Error loading data: {error}</p>
          </div>
        )}

        <div className="data-list">
          {filteredData.map((item) => (
            <div
              key={item.id}
              className={`data-item ${selectedData?.id === item.id ? 'selected' : ''}`}
              onClick={() => onDataSelect(item)}
            >
              <div className="data-item-header">
                <h3 className="data-item-title">{item.name}</h3>
                <span className="data-item-satellite">
                  {item.metadata.satellite}
                </span>
              </div>

              <div className="data-item-details">
                <div className="detail-row">
                  <span className="detail-label">Timestamp:</span>
                  <span className="detail-value">{formatTimestamp(item.timestamp)}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">
                    {item.location.latitude.toFixed(4)}, {item.location.longitude.toFixed(4)}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">Cloud Cover:</span>
                  <span className="detail-value">{item.metadata.cloudCover}%</span>
                </div>

                {item.metadata.resolution && (
                  <div className="detail-row">
                    <span className="detail-label">Resolution:</span>
                    <span className="detail-value">{item.metadata.resolution}m</span>
                  </div>
                )}
              </div>

              {item.imageUrl && (
                <div className="data-item-preview">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="preview-image"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {selectedData && (
          <div className="selected-data-details">
            <h3>Selected Dataset</h3>
            <div className="metadata-grid">
              {Object.entries(selectedData.metadata).map(([key, value]) => (
                <div key={key} className="metadata-item">
                  <span className="metadata-key">{key}:</span>
                  <span className="metadata-value">{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
