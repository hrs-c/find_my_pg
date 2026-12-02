import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaLock, FaUserSecret, FaArrowLeft } from 'react-icons/fa';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page bg-light py-5 min-vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Header Card */}
            <div className="card custom-card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle">
                  <FaShieldAlt size={32} />
                </div>
                <div>
                  <h2 className="fw-extrabold text-dark mb-1">Privacy Policy</h2>
                  <p className="text-muted small mb-0">Last updated: August 2026 | Privacy & Data Protection Statement</p>
                </div>
              </div>
              <p className="text-secondary lead fs-6 mb-0">
                FindMyPG values your privacy. This policy outlines how we collect, protect, and handle your personal data when you use our PG booking and listing portal.
              </p>
            </div>

            {/* Content Card */}
            <div className="card custom-card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
              <h5 className="fw-bold text-dark mb-3">1. Information We Collect</h5>
              <p className="text-muted small mb-4">
                We collect personal details provided by you during registration, including your name, email address, phone number, and optional profile avatar. For booking processing, move-in preferences are stored securely.
              </p>

              <h5 className="fw-bold text-dark mb-3">2. How We Use Your Data</h5>
              <p className="text-muted small mb-4">
                Your data is exclusively used to facilitate PG searches, process booking requests with verified PG owners, manage user authentication, and send booking updates. We never sell your personal data to third parties.
              </p>

              <h5 className="fw-bold text-dark mb-3">3. Data Security & Cookies</h5>
              <p className="text-muted small mb-4">
                We employ standard encryption technologies to protect user accounts. Local storage and cookies are used strictly to maintain your session login state and preserve wishlist preferences.
              </p>

              <h5 className="fw-bold text-dark mb-3">4. Contact Privacy Team</h5>
              <p className="text-muted small mb-0">
                For privacy inquiries or account data removal requests, please reach out to <span className="fw-semibold text-primary">privacy@findmypg.com</span>.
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

export default PrivacyPolicy;
