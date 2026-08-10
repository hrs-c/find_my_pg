// Standalone Reusable Footer Component

import React from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 border-top border-secondary">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold text-white d-flex align-items-center gap-2 mb-3">
              <FaBuilding className="text-primary" /> FindMy<span className="text-info">PG</span>
            </h4>
            <p className="text-light opacity-75 lh-base">
              FindMyPG is India's leading digital portal for discovering verified Paying Guest (PG) accommodations, student hostels, and premium co-living spaces with transparent pricing & zero brokerage fees.
            </p>
            <div className="d-flex gap-2 mt-3">
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle p-2" title="Facebook"><FaFacebookF /></a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle p-2" title="Twitter"><FaTwitter /></a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle p-2" title="Instagram"><FaInstagram /></a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle p-2" title="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-6">
            <h6 className="fw-bold text-white mb-3">Quick Navigation</h6>
            <ul className="list-unstyled lh-lg small">
              <li><Link to="/" className="text-decoration-none text-light opacity-75">Home</Link></li>
              <li><Link to="/search" className="text-decoration-none text-light opacity-75">Explore PGs</Link></li>
              <li><Link to="/about" className="text-decoration-none text-light opacity-75">About Us</Link></li>
            </ul>
          </div>

          {/* Top Localities in Ahmedabad */}
          <div className="col-lg-2 col-6">
            <h6 className="fw-bold text-white mb-3">Ahmedabad Areas</h6>
            <ul className="list-unstyled lh-lg small">
              <li><Link to="/search?location=Navrangpura" className="text-decoration-none text-light opacity-75">Navrangpura</Link></li>
              <li><Link to="/search?location=Bodakdev" className="text-decoration-none text-light opacity-75">Bodakdev</Link></li>
              <li><Link to="/search?location=Satellite" className="text-decoration-none text-light opacity-75">Satellite</Link></li>
              <li><Link to="/search?location=SG Highway" className="text-decoration-none text-light opacity-75">SG Highway</Link></li>
              <li><Link to="/search?location=Vastrapur" className="text-decoration-none text-light opacity-75">Vastrapur</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-bold text-white mb-3">Contact Info</h6>
            <ul className="list-unstyled text-light opacity-75 small lh-lg mb-3">
              <li className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> #101, SG Highway, Near ISKCON Circle, Ahmedabad - 380015
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-primary" /> +91 1800-123-4567 (Toll Free)
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-primary" /> support@findmypg.com
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary" />

        <div className="text-center text-light opacity-75 small">
          <span>© {new Date().getFullYear()} FindMyPG Platform. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
