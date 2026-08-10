// Admin Global System Settings Page Component

import React, { useState } from 'react';
import { FaCog, FaCheckCircle, FaLock, FaGlobe, FaShieldAlt } from 'react-icons/fa';

const AdminSettings = () => {
  const [platformFee, setPlatformFee] = useState('2.5');
  const [autoApprove, setAutoApprove] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg('System configuration settings saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="admin-settings-page">
      <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 mb-4">
        <h4 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
          <FaCog className="text-warning" /> Global Platform Settings
        </h4>

        {successMsg && (
          <div className="alert alert-success p-3 rounded-4 mb-4 d-flex align-items-center gap-2">
            <FaCheckCircle /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className="mb-4">
            <label className="form-label fw-semibold text-dark small">Platform Service Commission (%)</label>
            <input
              type="number"
              step="0.1"
              value={platformFee}
              onChange={(e) => setPlatformFee(e.target.value)}
              className="form-control bg-light fw-bold text-primary"
              style={{ maxWidth: '200px' }}
              required
            />
            <span className="text-muted extra-small">Commission deducted from owner monthly rent settlements.</span>
          </div>

          <div className="mb-4 form-check form-switch bg-light p-3 rounded-3">
            <input
              type="checkbox"
              className="form-check-input ms-0 me-2"
              id="autoApproveSwitch"
              checked={autoApprove}
              onChange={(e) => setAutoApprove(e.target.checked)}
            />
            <label className="form-check-label fw-semibold text-dark small" htmlFor="autoApproveSwitch">
              Auto-Approve New Owner PG Listings (Bypass Manual Moderation Queue)
            </label>
          </div>

          <div className="mb-4 form-check form-switch bg-light p-3 rounded-3 border-start border-4 border-danger">
            <input
              type="checkbox"
              className="form-check-input ms-0 me-2"
              id="maintSwitch"
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e.target.checked)}
            />
            <label className="form-check-label fw-bold text-danger small" htmlFor="maintSwitch">
              Enable System Maintenance Mode (Temporary Pause Public Registrations & Bookings)
            </label>
          </div>

          <button type="submit" className="btn btn-warning text-dark font-bold rounded-pill px-4 py-2 fw-bold">
            Save System Configurations
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;
