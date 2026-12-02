// Standalone Reusable Navbar Component

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePG } from '../context/PGContext';
import { ROLES } from '../constants';
import { FaBuilding, FaHeart } from 'react-icons/fa';
import ProfileDropdown from './ProfileDropdown';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const { currentUser, role } = useAuth();
  const { wishlist, pgs } = usePG();
  const validWishlistCount = pgs.filter((p) => wishlist.map(String).includes(String(p.id))).length;

  return (
    <header className="sticky-top bg-white border-bottom shadow-sm">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light py-3">
          {/* Brand Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center fw-extrabold fs-4 text-primary">
            <FaBuilding className="me-2 text-primary" />
            <span>FindMy<span className="text-secondary">PG</span></span>
          </Link>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMain"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMain">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
              <li className="nav-item">
                <Link to="/" className="nav-link px-3">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/search" className="nav-link px-3">Explore PGs</Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link px-3">About</Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link px-3">Contact</Link>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-3">
              {/* Wishlist Link - Only shown for logged-in User role */}
              {currentUser && role === ROLES.USER && (
                <Link to="/dashboard/wishlist" className="btn btn-light rounded-circle border shadow-sm position-relative p-2" title="My Saved Wishlist">
                  <FaHeart className="text-danger" />
                  {validWishlistCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {validWishlistCount}
                    </span>
                  )}
                </Link>
              )}

              {currentUser ? (
                <>
                  <NotificationBell />
                  <ProfileDropdown />
                </>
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
  );
};

export default Navbar;
