// Owner Dashboard Layout Component

import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaTachometerAlt,
  FaUserTie,
  FaPlusCircle,
  FaBuilding,
  FaCalendarCheck,
  FaStar,
  FaChartLine,
  FaSignOutAlt,
  FaBell,
  FaBars,
  FaArrowLeft
} from 'react-icons/fa';

const OwnerLayout = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/owner', icon: FaTachometerAlt },
    { label: 'Owner Profile', path: '/owner/profile', icon: FaUserTie },
    { label: 'Add New PG', path: '/owner/add-pg', icon: FaPlusCircle },
    { label: 'Manage PGs', path: '/owner/manage-pg', icon: FaBuilding },
    { label: 'Booking Requests', path: '/owner/bookings', icon: FaCalendarCheck },
    { label: 'Reviews', path: '/owner/reviews', icon: FaStar }
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Owner Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'show' : ''} p-3 d-flex flex-column border-end bg-white`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none fw-bold fs-5 text-success">
            <FaBuilding />
            <span>FindMy<span className="text-dark">PG</span> <small className="fs-6 text-muted">Owner</small></span>
          </Link>
          <button className="btn btn-sm btn-light d-lg-none" onClick={() => setSidebarOpen(false)}>×</button>
        </div>

        {/* Owner Mini Profile Banner */}
        <div className="bg-success-subtle p-3 rounded-4 mb-4 text-center border border-success-subtle">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
            alt={currentUser?.name}
            className="rounded-circle mb-2"
            width="60"
            height="60"
          />
          <h6 className="fw-bold mb-0 text-dark">{currentUser?.name}</h6>
          <span className="badge bg-success text-white rounded-pill px-3 py-1 mt-1">Verified Owner</span>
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
                  isActive ? 'bg-success text-white shadow-sm' : 'text-secondary hover-bg-light'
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

      {/* Content Area */}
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
              <img src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} alt="Avatar" className="rounded-circle" width="36" height="36" />
              <div className="d-none d-md-block">
                <div className="fw-bold small">{currentUser?.name}</div>
                <div className="text-muted extra-small">PG Property Partner</div>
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

export default OwnerLayout;
