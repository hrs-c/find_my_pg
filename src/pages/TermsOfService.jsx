import React from 'react';
import { Link } from 'react-router-dom';
import { FaFileContract, FaCheckCircle, FaShieldAlt, FaArrowLeft } from 'react-icons/fa';

const TermsOfService = () => {
  return (
    <div className="terms-of-service-page bg-light py-5 min-vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Header Card */}
            <div className="card custom-card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
                  <FaFileContract size={32} />
                </div>
                <div>
                  <h2 className="fw-extrabold text-dark mb-1">Terms of Service</h2>
                  <p className="text-muted small mb-0">Last updated: August 2026 | FindMyPG Terms & User Agreement</p>
                </div>
              </div>
              <p className="text-secondary lead fs-6 mb-0">
                Welcome to FindMyPG. By accessing our platform, booking a PG accommodation, or listing a property, you agree to comply with the following Terms of Service. Please read them carefully.
              </p>
            </div>

            {/* Content Card */}
            <div className="card custom-card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
              <h5 className="fw-bold text-dark mb-3">1. Account Registration & User Roles</h5>
              <p className="text-muted small mb-4">
                Users can register as either Tenants (looking for PG accommodation) or PG Owners (listing properties). You must provide accurate, verifiable information during registration. Accounts found using fraudulent credentials will be suspended.
              </p>

              <h5 className="fw-bold text-dark mb-3">2. PG Booking & Security Deposit Policy</h5>
              <p className="text-muted small mb-4">
                All PG bookings requested through FindMyPG are subject to room availability and owner approval. Security deposit amounts paid through the portal are refundable according to individual PG property rules upon check-out.
              </p>

              <h5 className="fw-bold text-dark mb-3">3. Property Listing & Owner Guidelines</h5>
              <p className="text-muted small mb-4">
                PG Owners are solely responsible for providing true images, correct pricing, valid address details, and available amenities. Listing misleading or fake property details is strictly prohibited and subject to listing removal.
              </p>

              <h5 className="fw-bold text-dark mb-3">4. Code of Conduct & Review Moderation</h5>
              <p className="text-muted small mb-4">
                Users and Owners must maintain respectful communication. Abusive, defamatory, or fake reviews will be audited and permanently removed by System Administrators.
              </p>

              <h5 className="fw-bold text-dark mb-3">5. Contact & Support</h5>
              <p className="text-muted small mb-0">
                If you have questions regarding these terms, please contact our support team at <span className="fw-semibold text-primary">support@findmypg.com</span>.
              </p>
            </div>

            {/* Back Button */}
            <div className="text-center">
              <Link to="/" className="btn btn-primary gradient-btn rounded-pill px-4 fw-bold d-inline-flex align-items-center gap-2">
                <FaArrowLeft /> Return to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
