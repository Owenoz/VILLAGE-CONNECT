import React, { useState } from 'react';
import './PageStyles.css';

const Services = () => {
  const [services] = useState([
    { id: 1, name: 'Plumber', provider: 'Moses K.', rating: 4.9, icon: '🔧', price: '50K' },
    { id: 2, name: 'Electrician', provider: 'Samuel N.', rating: 4.8, icon: '⚡', price: '60K' },
    { id: 3, name: 'Carpenter', provider: 'Patrick M.', rating: 4.7, icon: '🪚', price: '75K' },
    { id: 4, name: 'Tailor', provider: 'Rebecca A.', rating: 5.0, icon: '🧵', price: '40K' },
    { id: 5, name: 'Barber', provider: 'John B.', rating: 4.9, icon: '✂️', price: '10K' },
    { id: 6, name: 'Mechanic', provider: 'David O.', rating: 4.8, icon: '🔩', price: '100K' },
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">🔧</div>
        <div>
          <h1>Services</h1>
          <p>Find local service providers</p>
        </div>
      </div>

      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <div className="service-provider">{service.provider}</div>
            <div className="service-rating">
              <span>⭐ {service.rating}</span>
              <span className="service-price">{service.price}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Contact
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
