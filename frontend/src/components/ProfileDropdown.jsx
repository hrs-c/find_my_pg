// Profile Dropdown Component - Quick menu for current authenticated user

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../constants';
import { FaUser, FaTachometerAlt, FaCog, FaSignOutAlt, FaUserShield, FaUserTie } from 'react-icons/fa';

const ProfileDropdown = () => {
  const { currentUser, role, logout } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const getDashboardPath = () => {
    switch (role) {
      case ROLES.OWNER: return '/owner';
      case ROLES.ADMIN: return '/admin';
      default: return '/dashboard';
    }
  };

  return (
    <div className="dropdown">
      <button
        className="btn btn-light bg-white border rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-sm dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
      >
        <img
          src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' }}
          alt={currentUser.name}
          className="rounded-circle border"
          width="28"
          height="28"
        />
        <span className="fw-semibold small d-none d-sm-inline">{currentUser.name}</span>
      </button>

      <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 p-2 mt-2" style={{ minWidth: '220px' }}>
        <li className="p-2 border-bottom mb-2">
          <div className="fw-bold text-dark">{currentUser.name}</div>
          <div className="text-muted extra-small">{currentUser.email}</div>
          <span className="badge bg-primary-subtle text-primary rounded-pill mt-1">{role}</span>
        </li>

        <li>
          <Link to={getDashboardPath()} className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2">
            <FaTachometerAlt className="text-primary" /> Dashboard
          </Link>
        </li>

        <li>
          <Link to={`${getDashboardPath()}/profile`} className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2">
            <FaUser className="text-secondary" /> My Profile
          </Link>
        </li>

        <li>
          <Link to={`${getDashboardPath()}/settings`} className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2">
            <FaCog className="text-secondary" /> Settings
          </Link>
        </li>

        <li><hr className="dropdown-divider my-2" /></li>

        <li>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="dropdown-item rounded-3 py-2 text-danger d-flex align-items-center gap-2"
          >
            <FaSignOutAlt /> Sign Out
          </button>
        </li>
      </ul>
    </div>
  );
};

export default ProfileDropdown;
