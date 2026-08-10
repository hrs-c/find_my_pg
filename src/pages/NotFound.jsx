import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container py-5 text-center">
    <h1 className="display-1 fw-bold text-primary">404</h1>
    <h3 className="fw-bold text-dark">Page Not Found</h3>
    <p className="text-muted mb-4">The page you are looking for does not exist or has been moved.</p>
    <Link to="/" className="btn btn-primary gradient-btn rounded-pill px-4">Back to Home</Link>
  </div>
);

export default NotFound;
