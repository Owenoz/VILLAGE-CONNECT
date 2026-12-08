import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: '📱',
      title: 'Social Feed',
      description: 'Connect with your neighbors and share updates',
      path: '/social',
      color: '#3B82F6'
    },
    {
      icon: '🚨',
      title: 'Emergency',
      description: 'Report emergencies and get help fast',
      path: '/emergency',
      color: '#EF4444'
    },
    {
      icon: '🛒',
      title: 'Marketplace',
      description: 'Buy and sell locally',
      path: '/marketplace',
      color: '#10B981'
    },
    {
      icon: '🏍️',
      title: 'Boda-Boda',
      description: 'Book motorcycle rides',
      path: '/bodaboda',
      color: '#F59E0B'
    },
    {
      icon: '💼',
      title: 'Jobs',
      description: 'Find local job opportunities',
      path: '/jobs',
      color: '#8B5CF6'
    },
    {
      icon: '🔧',
      title: 'Services',
      description: 'Find plumbers, electricians & more',
      path: '/services',
      color: '#EC4899'
    },
    {
      icon: '📊',
      title: 'Polls',
      description: 'Vote on community decisions',
      path: '/polls',
      color: '#06B6D4'
    },
    {
      icon: '💰',
      title: 'Fundraising',
      description: 'Support community projects',
      path: '/fundraising',
      color: '#F97316'
    }
  ];

  return (
    <div className="home-page fade-in">
      <div className="hero">
        <div className="hero-icon">🏘️</div>
        <h1>Welcome to Kibiri Village</h1>
        <p>Your digital community platform</p>
        <div className="stats">
          <div className="stat">
            <div className="stat-value">500+</div>
            <div className="stat-label">Members</div>
          </div>
          <div className="stat">
            <div className="stat-value">1.2K</div>
            <div className="stat-label">Posts</div>
          </div>
          <div className="stat">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <Link
            key={index}
            to={feature.path}
            className="feature-card"
            style={{ '--feature-color': feature.color }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </Link>
        ))}
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="info-icon">⚡</div>
          <h3>Fast & Offline</h3>
          <p>Works even without internet connection</p>
        </div>
        <div className="info-card">
          <div className="info-icon">🔒</div>
          <h3>Secure</h3>
          <p>Your data is encrypted and protected</p>
        </div>
        <div className="info-card">
          <div className="info-icon">🌍</div>
          <h3>Community</h3>
          <p>Built by Kibiri, for Kibiri</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
