// About Us Page Component

import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { FaBuilding, FaShieldAlt, FaUsers, FaCity, FaStar, FaAward } from 'react-icons/fa';

const About = () => {
  return (
    <div className="about-page bg-light py-4 min-vh-100">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'About Us' }]} />

        {/* Hero Section */}
        <div className="card custom-card border-0 p-4 p-md-5 mb-5 bg-white shadow-sm rounded-4 text-center">
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 fw-bold mb-3">Our Mission</span>
          <h1 className="display-5 fw-extrabold text-dark mb-3">Revolutionizing Co-Living & PG Accommodations</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '750px' }}>
            FindMyPG was founded with a singular mission: to make finding safe, verified, affordable, and hygienic PG accommodations as effortless as booking a hotel room online.
          </p>
        </div>

        {/* Statistics Bar */}
        <div className="row g-4 mb-5 text-center">
          <div className="col-md-3 col-6">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 shadow-sm">
              <h2 className="display-6 fw-extrabold text-primary mb-1">10,000+</h2>
              <span className="text-muted small fw-semibold">Verified PG Beds</span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 shadow-sm">
              <h2 className="display-6 fw-extrabold text-success mb-1">10+</h2>
              <span className="text-muted small fw-semibold">Ahmedabad Localities Covered</span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 shadow-sm">
              <h2 className="display-6 fw-extrabold text-warning mb-1">4.8 / 5</h2>
              <span className="text-muted small fw-semibold">Average Tenant Rating</span>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 shadow-sm">
              <h2 className="display-6 fw-extrabold text-info mb-1">₹0</h2>
              <span className="text-muted small fw-semibold">Zero Brokerage Fees</span>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 h-100 shadow-sm">
              <FaShieldAlt className="text-primary display-4 mb-3" />
              <h5 className="fw-bold text-dark">Strict Verification</h5>
              <p className="text-muted small mb-0">
                Every PG listed undergo comprehensive physical inspections for fire safety, biometric access, clean kitchens, and owner background checks.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 h-100 shadow-sm">
              <FaUsers className="text-success display-4 mb-3" />
              <h5 className="fw-bold text-dark">Vibrant Community</h5>
              <p className="text-muted small mb-0">
                We foster comfortable co-living environments where students and tech professionals feel right at home with study desks & recreational areas.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 bg-white rounded-4 h-100 shadow-sm">
              <FaAward className="text-warning display-4 mb-3" />
              <h5 className="fw-bold text-dark">Transparent Pricing</h5>
              <p className="text-muted small mb-0">
                No hidden costs. Clear rent details, security deposit terms, and itemized digital invoices with automated payment tracking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
