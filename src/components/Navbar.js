import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          Employee Portal
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link 
              to="/dashboard" 
              className={`nav-link ${location.pathname === '/' || location.pathname === '/dashboard' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/employee-form" 
              className={`nav-link ${location.pathname === '/employee-form' ? 'active' : ''}`}
            >
              Employee Form
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;