// Public Website Layout Component

import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../constants';
import { FaBuilding, FaUser, FaUserTie, FaUserShield, FaHeart } from 'react-icons/fa';
import { usePG } from '../context/PGContext';

const PublicLayout = () => {
  const { currentUser, role, switchRole, logout } = useAuth();
  const { wishlist, pgs } = usePG();
  const navigate = useNavigate();

  const validWishlistCount = pgs.filter((p) => wishlist.map(String).includes(String(p.id))).length;

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Main Navbar */}
      <header className="sticky-top bg-white border-bottom shadow-sm">
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-light py-3">
            <Link to="/" className="navbar-brand d-flex align-items-center fw-bold fs-4 text-primary">
              <FaBuilding className="me-2 text-primary" />
              <span>FindMy<span className="text-secondary">PG</span></span>
            </Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#publicNavbar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="publicNavbar">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
                <li className="nav-item">
                  <Link to="/" className="nav-link px-3">Home</Link>
                </li>
                <li className="nav-item">
                  <Link to="/search" className="nav-link px-3">Explore PGs</Link>
                </li>
                <li className="nav-item">
                  <Link to="/about" className="nav-link px-3">About Us</Link>
                </li>
                <li className="nav-item">
                  <Link to="/contact" className="nav-link px-3">Contact</Link>
                </li>
              </ul>

              <div className="d-flex align-items-center gap-3">
                {/* Wishlist Link - Only visible for logged-in User role */}
                {currentUser && role === ROLES.USER && (
                  <Link to="/dashboard/wishlist" className="btn btn-outline-danger position-relative rounded-pill px-3" title="My Saved Wishlist">
                    <FaHeart />
                    {validWishlistCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {validWishlistCount}
                      </span>
                    )}
                  </Link>
                )}

                {currentUser ? (
                  <div className="dropdown">
                    <button
                      className="btn btn-primary gradient-btn dropdown-toggle d-flex align-items-center gap-2"
                      type="button"
                      id="userMenu"
                      data-bs-toggle="dropdown"
                    >
                      <img
                        src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' }}
                        alt="Avatar"
                        className="rounded-circle"
                        width="28"
                        height="28"
                      />
                      <span>{currentUser.name}</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end shadow">
                      <li>
                        <Link to={role === ROLES.OWNER ? '/owner' : role === ROLES.ADMIN ? '/admin' : '/dashboard'} className="dropdown-menu-item dropdown-item">
                          Dashboard Portal ({role})
                        </Link>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <button onClick={() => { logout(); navigate('/'); }} className="dropdown-item text-danger">Logout</button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <div className="d-flex gap-2">
                    <Link to="/login" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">Login</Link>
                    <Link to="/register" className="btn btn-primary gradient-btn rounded-pill px-4">Register</Link>
                  </div>
                )}
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Body Content */}
      <main className="flex-grow-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light pt-5 pb-4 mt-5 border-top border-secondary">
        <div className="container">
          <div className="row g-4 mb-4">
            <div className="col-lg-4">
              <h5 className="fw-bold text-white d-flex align-items-center gap-2 mb-3">
                <FaBuilding className="text-primary" /> FindMy<span className="text-info">PG</span>
              </h5>
              <p className="text-light opacity-75">
                India's #1 trusted platform for finding verified Paying Guest (PG) accommodations, hostels, and modern co-living spaces for students and working professionals.
              </p>
            </div>
            <div className="col-lg-4 col-6">
              <h6 className="fw-bold text-white mb-3">Quick Links</h6>
              <ul className="list-unstyled lh-lg">
                <li><Link to="/" className="text-decoration-none text-light opacity-75 hover-opacity-100">Home</Link></li>
                <li><Link to="/search" className="text-decoration-none text-light opacity-75 hover-opacity-100">Explore PGs</Link></li>
                <li><Link to="/about" className="text-decoration-none text-light opacity-75 hover-opacity-100">About Us</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 col-6">
              <h6 className="fw-bold text-white mb-3">Support</h6>
              <ul className="list-unstyled lh-lg">
                <li><Link to="/contact" className="text-decoration-none text-light opacity-75 hover-opacity-100">Contact Us</Link></li>
                <li><Link to="/privacy" className="text-decoration-none text-light opacity-75 hover-opacity-100">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-decoration-none text-light opacity-75 hover-opacity-100">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <hr className="border-secondary" />
          <div className="text-center text-light opacity-75 small">
            <span>© {new Date().getFullYear()} FindMyPG Portal. All Rights Reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
