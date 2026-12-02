import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaBuilding } from 'react-icons/fa';

const NotFound = () => (
  <div
    className="min-vh-100 d-flex align-items-center justify-content-center text-white"
    style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)' }}
  >
    <div className="text-center px-4">
      <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
        <FaBuilding className="text-warning" style={{ fontSize: '3rem' }} />
      </div>
      <div className="fw-extrabold mb-2" style={{ fontSize: '7rem', lineHeight: 1, color: 'rgba(255,255,255,0.15)' }}>
        404
      </div>
      <h2 className="fw-extrabold text-white mb-2">Oops! Page Not Found</h2>
      <p className="text-light opacity-75 mb-5" style={{ maxWidth: '420px', margin: '0 auto' }}>
        The page you're looking for doesn't exist, or has been moved. Let's get you back on track.
      </p>
      <div className="d-flex gap-3 justify-content-center flex-wrap">
        <Link to="/" className="btn btn-warning text-dark fw-bold rounded-pill px-5 py-2 d-flex align-items-center gap-2">
          <FaHome /> Back to Home
        </Link>
        <Link to="/search" className="btn btn-outline-light rounded-pill px-5 py-2 d-flex align-items-center gap-2">
          <FaSearch /> Browse PGs
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
