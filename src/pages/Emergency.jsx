import React from 'react';
import './PageStyles.css';

const Emergency = () => {
  const emergencyTypes = [
    { icon: '🚑', title: 'Medical', color: '#EF4444', number: '911' },
    { icon: '🚒', title: 'Fire', color: '#F59E0B', number: '999' },
    { icon: '👮', title: 'Police', color: '#3B82F6', number: '911' },
    { icon: '💧', title: 'Flood', color: '#06B6D4', number: '112' },
  ];

  return (
    <div className="page-container fade-in">
      <div className="page-header emergency-header">
        <div className="page-icon pulse">🚨</div>
        <div>
          <h1>Emergency Services</h1>
          <p>Quick access to help</p>
        </div>
      </div>

      <div className="emergency-grid">
        {emergencyTypes.map((type, index) => (
          <button
            key={index}
            className="emergency-card"
            style={{ '--card-color': type.color }}
          >
            <div className="emergency-icon">{type.icon}</div>
            <div className="emergency-title">{type.title}</div>
            <div className="emergency-number">{type.number}</div>
          </button>
        ))}
      </div>

      <div className="info-box">
        <div className="info-box-icon">ℹ️</div>
        <div>
          <strong>Stay Calm</strong>
          <p>Provide your location and describe the emergency clearly</p>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
