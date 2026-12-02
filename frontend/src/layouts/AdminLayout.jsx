// Admin Dashboard Layout Component

import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaBuilding,
  FaCalendarCheck,
  FaStar,
  FaCreditCard,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaUserShield,
  FaBars,
  FaArrowLeft
} from 'react-icons/fa';

const AdminLayout = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: FaTachometerAlt },
    { label: 'Manage Users', path: '/admin/users', icon: FaUsers },
    { label: 'Manage Owners', path: '/admin/owners', icon: FaUserTie },
    { label: 'Approve & Remove Listings', path: '/admin/pgs', icon: FaBuilding },
    { label: 'Manage Reviews', path: '/admin/reviews', icon: FaStar },
    { label: 'Support Inquiries', path: '/admin/messages', icon: FaEnvelope },
    { label: 'Settings', path: '/admin/settings', icon: FaCog }
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Admin Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'show' : ''} p-3 d-flex flex-column border-end bg-dark text-white`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none fw-bold fs-5 text-warning">
            <FaUserShield />
            <span>FindMy<span className="text-white">PG</span> <small className="fs-6 text-muted">Admin</small></span>
          </Link>
          <button className="btn btn-sm btn-outline-light d-lg-none" onClick={() => setSidebarOpen(false)}>×</button>
        </div>

        {/* Admin Profile Box */}
        <div className="bg-secondary bg-opacity-25 p-3 rounded-4 mb-4 text-center border border-secondary">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'}
            alt={currentUser?.name}
            className="rounded-circle mb-2"
            width="60"
            height="60"
          />
          <h6 className="fw-bold mb-0 text-white">{currentUser?.name}</h6>
          <span className="badge bg-warning text-dark rounded-pill px-3 py-1 mt-1">Super Admin</span>
        </div>

        {/* Nav Links */}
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
                  isActive ? 'bg-warning text-dark shadow-sm' : 'text-light hover-bg-secondary'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="pt-3 border-top border-secondary d-flex flex-column gap-2">
          <button onClick={handleLogout} className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-content">
        <header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center sticky-top shadow-sm">
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-light d-lg-none" onClick={() => setSidebarOpen(true)}>
              <FaBars />
            </button>
            <h5 className="fw-bold mb-0 text-dark">FindMyPG</h5>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center gap-2 border-start ps-3">
              <img src={currentUser?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'} alt="Avatar" className="rounded-circle" width="36" height="36" />
              <div className="d-none d-md-block">
                <div className="fw-bold small">{currentUser?.name}</div>
                <div className="text-muted extra-small">Administrator</div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
