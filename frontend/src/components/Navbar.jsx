import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/" style={{ fontSize: '1.5rem', borderRight: '1px solid white', paddingRight: '20px' }}>
          ✚ HealthCare
        </Link>
        <Link to="/">Dashboard</Link>
      </div>
      <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Admin Portal</div>
    </nav>
  );
};

export default Navbar;