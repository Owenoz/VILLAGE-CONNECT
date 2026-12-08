import React, { useState } from 'react';
import './PageStyles.css';

const BodaBoda = () => {
  const [riders] = useState([
    { id: 1, name: 'James Mukasa', rating: 4.8, trips: 342, available: true, bike: '🏍️' },
    { id: 2, name: 'Robert Ssali', rating: 4.9, trips: 589, available: true, bike: '🏍️' },
    { id: 3, name: 'Patrick Okot', rating: 4.7, trips: 234, available: false, bike: '🏍️' },
    { id: 4, name: 'Henry Nsubuga', rating: 5.0, trips: 123, available: true, bike: '🏍️' },
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">🏍️</div>
        <div>
          <h1>Boda-Boda</h1>
          <p>Book a ride in Kibiri</p>
        </div>
      </div>

      <div className="ride-booking">
        <input type="text" placeholder="📍 Pickup location" className="input-field" />
        <input type="text" placeholder="📍 Drop-off location" className="input-field" />
        <button className="btn btn-primary" style={{ width: '100%' }}>
          <span>🔍</span>
          <span>Find Riders</span>
        </button>
      </div>

      <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Available Riders</h2>
      
      <div className="riders-list">
        {riders.map(rider => (
          <div key={rider.id} className={`rider-card ${!rider.available ? 'unavailable' : ''}`}>
            <div className="rider-icon">{rider.bike}</div>
            <div className="rider-info">
              <h3>{rider.name}</h3>
              <div className="rider-stats">
                <span>⭐ {rider.rating}</span>
                <span>•</span>
                <span>{rider.trips} trips</span>
                <span>•</span>
                <span className={rider.available ? 'status-available' : 'status-busy'}>
                  {rider.available ? '✅ Available' : '⏸️ Busy'}
                </span>
              </div>
            </div>
            {rider.available && (
              <button className="btn btn-secondary">Book</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BodaBoda;
