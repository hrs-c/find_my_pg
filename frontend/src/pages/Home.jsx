// Public Home Page Component

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUtensils, FaWifi, FaHeadset, FaBuilding, FaUserCheck, FaCity, FaStar, FaArrowRight, FaHome } from 'react-icons/fa';
import SearchBar from '../components/SearchBar';
import PGCard from '../components/PGCard';
import ReviewCard from '../components/ReviewCard';
import { usePG } from '../context/PGContext';
import { CITIES, GENDER_TYPES } from '../constants';

const Home = () => {
  const { pgs, loading } = usePG();
  const publicPgs = pgs.filter(pg => pg.approvalStatus === 'APPROVED' || !pg.approvalStatus);
  const candidateFeatured = publicPgs.filter((p) => p.isFeatured || (p.rating && p.rating >= 4.5));
  const featuredPgs = (candidateFeatured.length > 0 ? candidateFeatured : publicPgs).slice(0, 3);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="position-relative py-5 bg-gradient-hero text-white overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)', minHeight: '520px' }}>
        <div className="container py-4 position-relative z-2">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="display-4 fw-extrabold text-white mb-3 lh-sm">
                  Find Your Perfect <span className="text-warning">PG & Co-Living</span> Space
                </h1>
                <p className="lead text-light opacity-75 mb-4">
                  Discover hygienic, fully furnished, budget-friendly Paying Guest accommodations for students & working professionals with zero brokerage fees.
                </p>
              </motion.div>
            </div>

            <div className="col-lg-5 text-center d-none d-lg-block">
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                alt="PG Room Hero"
                className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-50"
                style={{ maxHeight: '340px', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Search Bar Floating Container */}
          <div className="mt-4">
            <SearchBar />
          </div>
        </div>
      </section>



      {/* 3. Featured PGs Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <span className="text-primary fw-bold text-uppercase extra-small tracking-wider">Top Rated Accommodations</span>
              <h2 className="fw-extrabold text-dark mb-0">Featured PG Properties</h2>
            </div>
            <Link to="/search" className="btn btn-outline-primary rounded-pill px-4 d-flex align-items-center gap-2 fw-semibold">
              Explore All PGs <FaArrowRight />
            </Link>
          </div>

          <div className="row g-4">
            {loading ? (
              <div className="col-12 text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Fetching top-rated PGs...</p>
              </div>
            ) : featuredPgs.length === 0 ? (
              <div className="col-12 text-center py-5">
                <div className="display-4 text-muted mb-3">🏠</div>
                <h5 className="fw-bold text-dark">No Listings Available Yet</h5>
                <p className="text-muted small">PG listings will appear here once the backend is connected and data is loaded.</p>
              </div>
            ) : (
              featuredPgs.map((pg) => (
                <div key={pg.id} className="col-lg-4 col-md-6">
                  <PGCard pg={pg} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 4. Why Choose FindMyPG Features Grid */}
      <section className="py-5 bg-white">
        <div className="container py-3">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '650px' }}>
            <span className="text-primary fw-bold text-uppercase extra-small tracking-wider">Why Rent With Us</span>
            <h2 className="fw-extrabold text-dark">Hassle-Free PG Living Experience</h2>
            <p className="text-muted">We eliminate traditional brokerage hassles, unverified owners, and hidden food costs.</p>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-3 col-6">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaShieldAlt size={28} />
                </div>
                <h5 className="fw-bold text-dark">100% Verified</h5>
                <p className="text-muted small mb-0">Physical verification of every property and owner credentials.</p>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaUtensils size={28} />
                </div>
                <h5 className="fw-bold text-dark">Hygienic Food</h5>
                <p className="text-muted small mb-0">3 meals daily prepared in clean kitchens with quality assurance.</p>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaWifi size={28} />
                </div>
                <h5 className="fw-bold text-dark">High Speed Wi-Fi</h5>
                <p className="text-muted small mb-0">Seamless Internet bandwidth optimized for work from home & gaming.</p>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="p-4 rounded-4 bg-light h-100 border">
                <div className="bg-info bg-opacity-10 text-info rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3" style={{ width: '64px', height: '64px' }}>
                  <FaHeadset size={28} />
                </div>
                <h5 className="fw-bold text-dark">24/7 Support</h5>
                <p className="text-muted small mb-0">Dedicated support team for maintenance, rent queries, and security.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Top Cities Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
            <span className="text-primary fw-bold text-uppercase extra-small tracking-wider">Explore Ahmedabad</span>
            <h2 className="fw-extrabold text-dark">PGs in Prime Ahmedabad Localities</h2>
          </div>

          <div className="row g-3">
            {CITIES.slice(0, 6).map((city, idx) => (
              <div key={city} className="col-md-4 col-sm-6">
                <Link to={`/search?location=${city}`} className="text-decoration-none">
                  <div className="card custom-card border-0 p-4 text-center bg-white h-100 d-flex align-items-center justify-content-center">
                    <FaCity className="text-primary mb-2 fs-2" />
                    <h5 className="fw-bold text-dark mb-1">{city}</h5>
                    <span className="text-muted small">50+ Verified PGs</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PG Owner CTA Banner */}
      <section className="py-5 bg-primary text-white position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)' }}>
        <div className="container py-4 text-center position-relative z-2">
          <h2 className="display-6 fw-extrabold mb-3">Are You a PG Owner or Property Partner?</h2>
          <p className="lead opacity-90 mx-auto mb-4" style={{ maxWidth: '650px' }}>
            List your PG property on FindMyPG to get verified tenant leads, automated digital bookings, and monthly rent management tools.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/owner" className="btn btn-light text-primary btn-lg rounded-pill px-5 fw-bold shadow">
              List Your PG Property Now
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg rounded-pill px-4">
              Talk to Partnership Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
