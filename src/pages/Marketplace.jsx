import React, { useState } from 'react';
import './PageStyles.css';

const Marketplace = () => {
  const [products] = useState([
    { id: 1, name: 'Fresh Tomatoes', price: '5,000 UGX', seller: 'Mary K.', image: '🍅' },
    { id: 2, name: 'Maize (50kg)', price: '45,000 UGX', seller: 'John M.', image: '🌽' },
    { id: 3, name: 'Eggs (Tray)', price: '12,000 UGX', seller: 'Sarah N.', image: '🥚' },
    { id: 4, name: 'Bananas', price: '3,000 UGX', seller: 'Peter O.', image: '🍌' },
    { id: 5, name: 'Chicken', price: '25,000 UGX', seller: 'Grace W.', image: '🐔' },
    { id: 6, name: 'Milk (5L)', price: '8,000 UGX', seller: 'David K.', image: '🥛' },
  ]);

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <div className="page-icon">🛒</div>
        <div>
          <h1>Marketplace</h1>
          <p>Buy and sell locally</p>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn btn-primary">
          <span>➕</span>
          <span>Sell Item</span>
        </button>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <h3>{product.name}</h3>
            <div className="product-price">{product.price}</div>
            <div className="product-seller">by {product.seller}</div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Contact Seller
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
