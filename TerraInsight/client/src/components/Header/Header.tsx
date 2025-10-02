import React from 'react';
import './Header.css';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">
            <span className="terra">Terra</span>
            <span className="insight">Insight</span>
          </h1>
          <p className="header-subtitle">Geospatial Analytics Platform</p>
        </div>
        <div className="header-right">
          <nav className="header-nav">
            <button className="nav-button active">Dashboard</button>
            <button className="nav-button">Analytics</button>
            <button className="nav-button">Data</button>
            <button className="nav-button">Settings</button>
          </nav>
          <div className="user-menu">
            <div className="user-avatar">DU</div>
            <span className="user-name">Demo User</span>
          </div>
        </div>
      </div>
    </header>
  );
};
