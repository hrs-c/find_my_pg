// User Dashboard Layout Component

import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaTachometerAlt,
  FaUser,
  FaHeart,
  FaBookmark,
  FaCreditCard,
  FaStar,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaBuilding,
  FaBars,
  FaHome
} from 'react-icons/fa';

const UserLayout = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt },
    { label: 'Go to Home Page', path: '/', icon: FaHome },
    { label: 'My Profile', path: '/dashboard/profile', icon: FaUser },
    { label: 'Wishlist', path: '/dashboard/wishlist', icon: FaHeart },
    { label: 'My Bookings', path: '/dashboard/bookings', icon: FaBookmark },
    { label: 'Payments', path: '/dashboard/payments', icon: FaCreditCard },
    { label: 'My Reviews', path: '/dashboard/reviews', icon: FaStar },
    { label: 'Settings', path: '/dashboard/settings', icon: FaCog }
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'show' : ''} p-3 d-flex flex-column`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none fw-bold fs-5 text-primary">
            <FaBuilding />
            <span>FindMy<span className="text-secondary">PG</span></span>
          </Link>
          <button className="btn btn-sm btn-light d-lg-none" onClick={() => setSidebarOpen(false)}>×</button>
        </div>

        {/* User Mini Profile */}
        <div className="bg-light p-3 rounded-4 mb-4 text-center">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
            alt={currentUser?.name || 'User'}
            className="rounded-circle mb-2"
            width="60"
            height="60"
          />
          <h6 className="fw-bold mb-0 text-dark">{currentUser?.name}</h6>
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 mt-1">User Account</span>
        </div>

        {/* Navigation Links */}
        <nav className="nav flex-column gap-1 flex-grow-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`nav-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 fw-medium ${
                  isActive ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-bg-light'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="pt-3 border-top d-flex flex-column gap-2">
          <button onClick={handleLogout} className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dashboard-content">
        {/* Dashboard Top Header */}
        <header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center sticky-top shadow-sm">
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-light d-lg-none" onClick={() => setSidebarOpen(true)}>
              <FaBars />
            </button>
            <h5 className="fw-bold mb-0 text-dark">FindMyPG</h5>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="btn btn-outline-primary btn-sm rounded-pill d-none d-md-flex align-items-center gap-2">
              <FaHome /> Go to Home Page
            </Link>
            <div className="d-flex align-items-center gap-2 border-start ps-3">
              <img src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'} alt="Avatar" className="rounded-circle" width="36" height="36" />
              <div className="d-none d-md-block">
                <div className="fw-bold small">{currentUser?.name}</div>
                <div className="text-muted extra-small">{currentUser?.email}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page View Container */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
