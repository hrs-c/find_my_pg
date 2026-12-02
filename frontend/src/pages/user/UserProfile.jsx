// User Profile Page Component

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCamera, FaSave, FaCheckCircle } from 'react-icons/fa';

const UserProfile = () => {
  const { currentUser, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Prayag Gohil',
    email: currentUser?.email || 'prayag.gohil@example.com',
    phone: currentUser?.phone || '+91 99887 76655',
    address: 'Satellite, Ahmedabad - 380015',
    emergencyContact: '+91 98220 11223',
    gender: 'Male',
    occupation: 'Student / Software Developer',
    avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
  });

  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, avatar: imageUrl }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setSuccessMsg('Profile updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="user-profile-page">
      <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 mb-4">
        <h4 className="fw-bold text-dark mb-4">My Account Profile</h4>

        {successMsg && (
          <div className="alert alert-success p-3 rounded-4 mb-4 d-flex align-items-center gap-2">
            <FaCheckCircle /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Avatar Header */}
          <div className="d-flex align-items-center gap-4 mb-4 p-3 bg-light rounded-4">
            <div className="position-relative">
              <img
                src={formData.avatar}
                alt={formData.name}
                className="rounded-circle border border-3 border-primary shadow-sm"
                width="90"
                height="90"
              />
              <label
                htmlFor="avatarInput"
                className="position-absolute bottom-0 end-0 bg-primary text-white p-2 rounded-circle shadow-sm cursor-pointer"
                title="Change Profile Photo"
                style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <FaCamera size={14} />
              </label>
              <input
                type="file"
                id="avatarInput"
                accept="image/*"
                onChange={handleAvatarChange}
                className="d-none"
              />
            </div>
            <div>
              <h5 className="fw-bold text-dark mb-1">{formData.name}</h5>
              <p className="text-muted small mb-1">{formData.email}</p>
              <span className="badge bg-primary-subtle text-primary rounded-pill">Tenant Account</span>
            </div>
          </div>

          {/* Profile Form Fields */}
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaUser /></span>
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
              <label className="form-label fw-semibold text-dark small">Phone Number</label>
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

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Emergency Contact Number</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaPhone /></span>
                <input
                  type="tel"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  className="form-control bg-light"
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="form-select bg-light"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Occupation / Institute</label>
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className="form-control bg-light"
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold text-dark small">Permanent Residential Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted"><FaMapMarkerAlt /></span>
                <textarea
                  rows="3"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-control bg-light"
                ></textarea>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary gradient-btn rounded-pill px-4 fw-bold d-flex align-items-center gap-2">
            <FaSave /> Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
