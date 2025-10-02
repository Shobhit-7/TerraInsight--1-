import React, { useState, useEffect } from 'react';
import { AnalyticsResult, MapBounds } from '@shared/types';
import { useAnalytics } from '../../hooks/useAnalytics';
import { formatTimestamp } from '@shared/utils';
import './AnalyticsPanel.css';

interface AnalyticsPanelProps {
  analyticsResults: AnalyticsResult[];
  onAnalyticsUpdate: (results: AnalyticsResult[]) => void;
  mapBounds: MapBounds;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({
  analyticsResults,
  onAnalyticsUpdate,
  mapBounds,
}) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(0.5);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { data, loading, error, fetchAnalytics, createAnalysis } = useAnalytics();

  useEffect(() => {
    fetchAnalytics({
      type: selectedType === 'all' ? undefined : selectedType,
      bounds: mapBounds,
      confidence: confidenceThreshold,
    });
  }, [selectedType, confidenceThreshold, mapBounds, fetchAnalytics]);

  useEffect(() => {
    if (data) {
      onAnalyticsUpdate(data);
    }
  }, [data, onAnalyticsUpdate]);

  const handleStartAnalysis = async (analysisType: string) => {
    setIsAnalyzing(true);
    try {
      await createAnalysis(['1', '2'], analysisType, {
        bounds: mapBounds,
        confidenceThreshold,
      });
      // Refresh analytics after creating new analysis
      await fetchAnalytics({
        type: selectedType === 'all' ? undefined : selectedType,
        bounds: mapBounds,
        confidence: confidenceThreshold,
      });
    } catch (error) {
      console.error('Failed to start analysis:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analysisTypes = [
    { id: 'vegetation', name: 'Vegetation Analysis', color: '#4CAF50' },
    { id: 'urban', name: 'Urban Development', color: '#FF9800' },
    { id: 'water', name: 'Water Detection', color: '#2196F3' },
    { id: 'deforestation', name: 'Deforestation', color: '#F44336' },
    { id: 'climate', name: 'Climate Analysis', color: '#9C27B0' },
  ];

  const getTypeColor = (type: string) => {
    return analysisTypes.find(t => t.id === type)?.color || '#757575';
  };

  return (
    <div className="analytics-panel">
      <div className="panel-header">
        <h2>Analytics</h2>
        <div className="analytics-count">{analyticsResults.length} results</div>
      </div>

      <div className="panel-content">
        <div className="analytics-controls">
          <div className="analysis-buttons">
            <h3>Start Analysis</h3>
            <div className="button-grid">
              {analysisTypes.map((type) => (
                <button
                  key={type.id}
                  className="analysis-button"
                  style={{ borderColor: type.color }}
                  onClick={() => handleStartAnalysis(type.id)}
                  disabled={isAnalyzing}
                >
                  <span className="button-icon" style={{ backgroundColor: type.color }}></span>
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filters">
            <div className="filter-group">
              <label>Analysis Type:</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="all">All Types</option>
                {analysisTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Min Confidence: {(confidenceThreshold * 100).toFixed(0)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
                className="confidence-slider"
              />
            </div>
          </div>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading analytics...</p>
          </div>
        )}

        {isAnalyzing && (
          <div className="analyzing-state">
            <div className="spinner"></div>
            <p>Running analysis...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Error loading analytics: {error}</p>
          </div>
        )}

        <div className="analytics-list">
          {analyticsResults
            .filter(result => selectedType === 'all' || result.type === selectedType)
            .filter(result => result.confidence >= confidenceThreshold)
            .map((result) => (
              <div key={result.id} className="analytics-item">
                <div className="analytics-item-header">
                  <div className="type-indicator" style={{ backgroundColor: getTypeColor(result.type) }}></div>
                  <h3 className="analytics-item-title">{result.title}</h3>
                  <div className="confidence-badge">
                    {(result.confidence * 100).toFixed(1)}%
                  </div>
                </div>

                <p className="analytics-description">{result.description}</p>

                <div className="analytics-details">
                  <div className="detail-row">
                    <span className="detail-label">Type:</span>
                    <span className="detail-value">{result.type}</span>
                  </div>

                  <div className="detail-row">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">
                      {result.location.latitude.toFixed(4)}, {result.location.longitude.toFixed(4)}
                    </span>
                  </div>

                  <div className="detail-row">
                    <span className="detail-label">Timestamp:</span>
                    <span className="detail-value">{formatTimestamp(result.timestamp)}</span>
                  </div>

                  {result.area && (
                    <div className="detail-row">
                      <span className="detail-label">Area:</span>
                      <span className="detail-value">{result.area.toFixed(2)} km²</span>
                    </div>
                  )}
                </div>

                {Object.keys(result.data).length > 0 && (
                  <div className="analysis-data">
                    <h4>Analysis Data</h4>
                    <div className="data-grid">
                      {Object.entries(result.data).map(([key, value]) => (
                        <div key={key} className="data-item">
                          <span className="data-key">{key}:</span>
                          <span className="data-value">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
