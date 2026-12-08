import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Social from './pages/Social';
import Emergency from './pages/Emergency';
import Marketplace from './pages/Marketplace';
import BodaBoda from './pages/BodaBoda';
import Jobs from './pages/Jobs';
import Services from './pages/Services';
import Polls from './pages/Polls';
import './App.css';

function App() {
  const [isInstalled, setIsInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Listen for install prompt
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setIsInstalled(true));

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', () => setIsInstalled(true));
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <Router>
      <div className="app">
        <Header isInstalled={isInstalled} onInstall={handleInstall} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/social" element={<Social />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/bodaboda" element={<BodaBoda />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/polls" element={<Polls />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </Router>
  );
}

function Header({ isInstalled, onInstall }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🏘️</span>
          <span className="logo-text">Village Connect</span>
        </div>
        {!isInstalled && (
          <button onClick={onInstall} className="install-btn">
            <span>📲</span>
            <span>Install</span>
          </button>
        )}
      </div>
    </header>
  );
}

function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: '🏠', label: 'Home' },
    { path: '/social', icon: '📱', label: 'Social' },
    { path: '/emergency', icon: '🚨', label: 'SOS' },
    { path: '/marketplace', icon: '🛒', label: 'Shop' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export default App;
