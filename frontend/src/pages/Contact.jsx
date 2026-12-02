import React, { useState } from 'react';
import apiClient from '../api/client';
import Breadcrumb from '../components/Breadcrumb';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await apiClient.post('/contact', formData);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }, 3000);
    } catch (err) {
      console.error("Failed to send contact message", err);
      setErrorMsg(err.response?.data?.message || 'Failed to submit inquiry. Please try again later.');
    }
  };

  return (
    <div className="contact-page bg-light py-4 min-vh-100">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Contact Us' }]} />

        <div className="text-center mx-auto mb-5" style={{ maxWidth: '650px' }}>
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 fw-bold mb-2">24/7 Support</span>
          <h2 className="display-6 fw-extrabold text-dark">Get in Touch With Us</h2>
          <p className="text-muted">Have a question regarding PG listings, owner verification, or booking payments? Our team is here to help.</p>
        </div>

        <div className="row g-4 mb-5">
          {/* Contact Cards */}
          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 text-center bg-white h-100 rounded-4 shadow-sm">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <FaPhoneAlt size={24} />
              </div>
              <h5 className="fw-bold text-dark">Call Support</h5>
              <p className="text-muted small mb-2">Mon-Sat from 9am to 8pm</p>
              <a href="tel:+9118001234567" className="fw-bold text-primary text-decoration-none">+91 1800-123-4567</a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 text-center bg-white h-100 rounded-4 shadow-sm">
              <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <FaEnvelope size={24} />
              </div>
              <h5 className="fw-bold text-dark">Email Support</h5>
              <p className="text-muted small mb-2">We reply within 24 hours</p>
              <a href="mailto:support@findmypg.com" className="fw-bold text-success text-decoration-none">support@findmypg.com</a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card border-0 p-4 text-center bg-white h-100 rounded-4 shadow-sm">
              <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <FaMapMarkerAlt size={24} />
              </div>
              <h5 className="fw-bold text-dark">Headquarters</h5>
              <p className="text-muted small mb-0">#101, SG Highway, Near ISKCON Circle, Ahmedabad - 380015</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card custom-card border-0 p-4 p-md-5 bg-white rounded-4 shadow-lg">
              <h4 className="fw-bold text-dark mb-4">Send Us a Direct Message</h4>

              {submitted ? (
                <div className="alert alert-success p-4 text-center rounded-4">
                  <FaCheckCircle className="display-4 text-success mb-2" />
                  <h5 className="fw-bold">Message Sent Successfully!</h5>
                  <p className="mb-0">Thank you for reaching out. Our support agent will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {errorMsg && (
                    <div className="alert alert-danger p-3 rounded-4 mb-3 small">{errorMsg}</div>
                  )}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark small">Your Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-control bg-light"
                        placeholder="Prayag Gohil"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark small">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-control bg-light"
                        placeholder="prayag@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark small">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="form-control bg-light"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark small">Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="form-control bg-light"
                        placeholder="Inquiry about PG listing"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark small">Your Message</label>
                    <textarea
                      rows="5"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-control bg-light"
                      placeholder="Write your query here..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary gradient-btn btn-lg rounded-pill fw-bold w-100 d-flex align-items-center justify-content-center gap-2">
                    <FaPaperPlane /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
