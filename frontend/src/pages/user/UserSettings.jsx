import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaLock, FaBell, FaShieldAlt, FaTrash, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const UserSettings = () => {
  const { currentUser, updateProfile } = useAuth();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (currentUser?.password && currentPass !== currentUser.password) {
      setErrorMsg('Current password does not match.');
      return;
    }
    if (newPass.length < 4) {
      setErrorMsg('New password must be at least 4 characters long.');
      return;
    }
    try {
      await updateProfile({ ...currentUser, password: newPass });
      setSuccessMsg('Password updated successfully!');
      setCurrentPass('');
      setNewPass('');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setErrorMsg('Failed to update password.');
    }
  };

  return (
    <div className="user-settings-page">
      <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 mb-4">
        <h4 className="fw-bold text-dark mb-4">Account Settings & Preferences</h4>

        {successMsg && (
          <div className="alert alert-success p-3 rounded-4 mb-4 d-flex align-items-center gap-2">
            <FaCheckCircle /> {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="alert alert-danger p-3 rounded-4 mb-4 d-flex align-items-center gap-2">
            <FaExclamationCircle /> {errorMsg}
          </div>
        )}

        {/* Change Password */}
        <div className="mb-5 border-bottom pb-4">
          <h6 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <FaLock className="text-primary" /> Change Password
          </h6>

          <form onSubmit={handlePasswordChange} style={{ maxWidth: '500px' }}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Current Password</label>
              <input
                type="password"
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
                className="form-control bg-light"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">New Password</label>
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                className="form-control bg-light"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary gradient-btn rounded-pill px-4 btn-sm fw-bold">
              Update Password
            </button>
          </form>
        </div>

        {/* Notification Preferences */}
        <div className="mb-5 border-bottom pb-4">
          <h6 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <FaBell className="text-warning" /> Notification Preferences
          </h6>

          <div className="form-check form-switch mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="emailAlerts"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
            <label className="form-check-label fw-semibold text-dark small" htmlFor="emailAlerts">
              Receive Rent Payment Due & Booking Status Emails
            </label>
          </div>

          <div className="form-check form-switch">
            <input
              type="checkbox"
              className="form-check-input"
              id="smsAlerts"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
            />
            <label className="form-check-label fw-semibold text-dark small" htmlFor="smsAlerts">
              Receive SMS Notifications for Booking Updates
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <h6 className="fw-bold text-danger mb-3 d-flex align-items-center gap-2">
            <FaTrash /> Danger Zone
          </h6>
          <p className="text-muted small mb-3">Once you delete your tenant account, all your booking records and wishlist data will be permanently cleared.</p>
          <button onClick={() => alert('Account Deletion Requested')} className="btn btn-outline-danger btn-sm rounded-pill px-4">
            Delete My Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
