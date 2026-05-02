import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
        Find the perfect <span className="gradient-text">Professional</span>
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        Connect with top-rated Builders, Plumbers, Electricians, and Property Dealers for your next project.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        {['Builders', 'Plumbers', 'Electricians', 'Property Dealers'].map((category) => (
          <div key={category} className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{category}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Expert {category.toLowerCase()} ready for hire.
            </p>
            <Link to="/register" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1rem' }}>
              Explore {category}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
