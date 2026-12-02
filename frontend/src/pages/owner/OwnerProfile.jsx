// Owner Profile Page Component

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaUserTie, FaBuilding, FaPhone, FaEnvelope, FaUniversity, FaCheckCircle, FaShieldAlt, FaSave } from 'react-icons/fa';

const OwnerProfile = () => {
  const { currentUser, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    businessName: '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    gstin: '',
    bankName: '',
    accName: '',
    accNo: '',
    ifsc: '',
    kycStatus: 'Pending Verification'
  });

  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setSuccessMsg('Owner Partner profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="owner-profile-page">
      <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 mb-4">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <h4 className="fw-bold text-dark mb-1">PG Owner Business Profile</h4>
            <p className="text-muted small mb-0">Manage partner contact information & automated bank payout settings.</p>
          </div>
          <span className="badge bg-success-subtle text-success border border-success px-3 py-2 rounded-pill fw-bold">
            <FaCheckCircle className="me-1" /> {formData.kycStatus}
          </span>
        </div>

        {successMsg && (
          <div className="alert alert-success p-3 rounded-4 mb-4 d-flex align-items-center gap-2">
            <FaCheckCircle /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Business & Personal Details */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2">Business & Contact Info</h6>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Owner / Manager Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaUserTie /></span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control bg-light"
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Business / Brand Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaBuilding /></span>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className="form-control bg-light"
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaEnvelope /></span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control bg-light"
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Contact Phone Number</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaPhone /></span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-control bg-light"
                  required
                />
              </div>
            </div>
          </div>

          {/* Bank Account Settings for Rent Payouts */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2 d-flex align-items-center gap-2">
            <FaUniversity className="text-success" /> Rent Payout Bank Account Details
          </h6>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Account Holder Name</label>
              <input
                type="text"
                name="accName"
                value={formData.accName}
                onChange={handleChange}
                className="form-control bg-light"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="form-control bg-light"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Account Number</label>
              <input
                type="text"
                name="accNo"
                value={formData.accNo}
                onChange={handleChange}
                className="form-control bg-light"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">IFSC Code</label>
              <input
                type="text"
                name="ifsc"
                value={formData.ifsc}
                onChange={handleChange}
                className="form-control bg-light"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-success rounded-pill px-4 fw-bold d-flex align-items-center gap-2">
            <FaSave /> Save Owner Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default OwnerProfile;
