// PG Details Page Component

import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import Gallery from '../components/Gallery';
import RatingComponent from '../components/RatingComponent';
import ReviewCard from '../components/ReviewCard';
import Modal from '../components/Modal';
import { usePG } from '../context/PGContext';
import { useAuth } from '../context/AuthContext';
import {
  FaMapMarkerAlt,
  FaCheckCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaShieldAlt,
  FaBed,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaStar,
  FaHeart,
  FaRegHeart,
  FaShareAlt,
  FaCheck,
  FaRegCheckCircle
} from 'react-icons/fa';

const PGDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pgs, wishlist, toggleWishlist, reviews, createBooking, addReview } = usePG();
  const { currentUser } = useAuth();

  const pg = pgs.find((p) => p.id === id) || pgs[0];
  const pgReviews = reviews.filter((r) => r.pgId === pg.id);

  // Modals state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Form states
  const [selectedRoom, setSelectedRoom] = useState(pg.roomTypes?.[0]?.type || 'Double Sharing');
  const [moveInDate, setMoveInDate] = useState('2026-08-15');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState('');

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const isWishlisted = wishlist.includes(pg.id);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const matchedRoom = pg.roomTypes?.find((r) => r.type === selectedRoom);

    createBooking({
      pgId: pg.id,
      pgName: pg.name,
      location: `${pg.area}, ${pg.city}`,
      userName: currentUser?.name || 'Prayag Gohil',
      userEmail: currentUser?.email || 'user@example.com',
      roomType: selectedRoom,
      monthlyRent: matchedRoom ? matchedRoom.price : pg.price,
      deposit: pg.deposit || 15000,
      moveInDate
    });

    setBookingSuccessMsg('Booking Request Submitted Successfully! Owner will verify your request.');
    setTimeout(() => {
      setBookingSuccessMsg('');
      setIsBookingModalOpen(false);
      navigate('/dashboard/bookings');
    }, 1500);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    addReview({
      pgId: pg.id,
      pgName: pg.name,
      userName: currentUser?.name || 'Student Reviewer',
      userAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating: reviewRating,
      comment: reviewComment
    });
    setReviewComment('');
    setIsReviewModalOpen(false);
  };

  return (
    <div className="pg-details-page bg-light py-4">
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Explore PGs', path: '/search' }, { label: pg.city, path: `/search?location=${pg.city}` }, { label: pg.name }]} />

        {/* Page Header */}
        <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                <span className="badge bg-primary px-3 py-1 rounded-pill">{pg.gender} PG</span>
                {pg.isVerified && (
                  <span className="badge badge-verified bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3 py-1 rounded-pill d-flex align-items-center gap-1">
                    <FaCheckCircle /> Verified Property
                  </span>
                )}
              </div>
              <h2 className="fw-extrabold text-dark mb-1">{pg.name}</h2>
              <p className="text-muted small mb-2 d-flex align-items-center gap-1">
                <FaMapMarkerAlt className="text-primary" /> {pg.address}
              </p>
              <RatingComponent value={pg.rating} reviewsCount={pg.reviewsCount} showText={true} />
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                onClick={() => toggleWishlist(pg.id)}
                className={`btn rounded-circle p-3 shadow-sm border ${
                  isWishlisted ? 'btn-danger text-white' : 'btn-light text-danger'
                }`}
                title="Wishlist"
              >
                {isWishlisted ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }}
                className="btn btn-light rounded-circle p-3 shadow-sm border text-secondary"
                title="Share PG"
              >
                <FaShareAlt size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mb-4">
          <Gallery images={pg.images} />
        </div>

        <div className="row g-4">
          {/* Main Left Details */}
          <div className="col-lg-8">
            {/* Overview & Description */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <h4 className="fw-bold text-dark mb-3">About Property</h4>
              <p className="text-secondary lh-lg mb-0">{pg.description}</p>
            </div>

            {/* Room Sharing & Pricing Options */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <FaBed className="text-primary" /> Room Options & Pricing
              </h4>
              <div className="row g-3">
                {pg.roomTypes?.map((rt, idx) => (
                  <div key={idx} className="col-md-4 col-6">
                    <div className="border rounded-4 p-3 text-center bg-light hover-shadow transition">
                      <span className="badge bg-primary-subtle text-primary rounded-pill mb-2">{rt.type}</span>
                      <h4 className="fw-extrabold text-primary mb-1">₹{rt.price.toLocaleString()}</h4>
                      <span className="text-muted extra-small d-block mb-2">/ month / bed</span>
                      <span className="badge bg-success-subtle text-success small">{rt.available} Beds Available</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <h4 className="fw-bold text-dark mb-3">Amenities & Facilities</h4>
              <div className="row g-3">
                {pg.amenities?.map((amenity, idx) => (
                  <div key={idx} className="col-md-6">
                    <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                      <FaRegCheckCircle className="text-success fs-5 flex-shrink-0" />
                      <span className="fw-semibold text-dark small">{amenity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <h4 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> Location & Surroundings
              </h4>
              <div className="bg-light p-5 rounded-4 text-center border">
                <FaMapMarkerAlt className="text-primary display-4 mb-2" />
                <h6 className="fw-bold text-dark">{pg.address}</h6>
                <p className="text-muted small mb-3">5 mins from Bus Stop & Metro Station | 10 mins from Tech Park</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(pg.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary btn-sm rounded-pill px-4"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Ratings & Reviews Breakdown */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <h4 className="fw-bold text-dark mb-0">Tenant Reviews ({pgReviews.length})</h4>
                <button onClick={() => setIsReviewModalOpen(true)} className="btn btn-outline-primary rounded-pill px-4 btn-sm fw-bold">
                  <FaStar className="me-1" /> Write a Review
                </button>
              </div>

              {pgReviews.length === 0 ? (
                <p className="text-muted small">No reviews written yet. Be the first tenant to leave feedback!</p>
              ) : (
                <div className="row g-3">
                  {pgReviews.map((rev) => (
                    <div key={rev.id} className="col-12">
                      <ReviewCard review={rev} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar: Rent Box & Owner Info */}
          <div className="col-lg-4">
            <div className="sticky-top" style={{ top: '90px' }}>
              <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-lg rounded-4">
                <span className="text-muted extra-small fw-bold">STARTING FROM</span>
                <div className="d-flex align-items-baseline gap-1 my-2">
                  <h2 className="display-6 fw-extrabold text-primary mb-0">₹{pg.price.toLocaleString()}</h2>
                  <span className="text-muted small">/ month</span>
                </div>
                <div className="text-muted small mb-3">
                  Security Deposit: <strong className="text-dark">₹{(pg.deposit || 15000).toLocaleString()}</strong> (Refundable)
                </div>

                <div className="d-grid gap-2 mb-4">
                  <button onClick={() => setIsBookingModalOpen(true)} className="btn btn-primary gradient-btn btn-lg rounded-pill fw-bold">
                    Send Booking Request
                  </button>
                  <button onClick={() => setIsContactModalOpen(true)} className="btn btn-outline-secondary btn-lg rounded-pill fw-bold">
                    Contact Owner
                  </button>
                </div>

                {/* Owner Mini Card */}
                <div className="p-3 bg-light rounded-4 border">
                  <span className="text-muted extra-small fw-bold d-block mb-2">PROPERTY OWNER</span>
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={pg.owner?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                      alt={pg.owner?.name}
                      className="rounded-circle"
                      width="48"
                      height="48"
                    />
                    <div>
                      <h6 className="fw-bold mb-0 text-dark">{pg.owner?.name || 'Rajesh Sharma'}</h6>
                      <span className="badge bg-success-subtle text-success extra-small">Verified Partner</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} title={`Book ${pg.name}`}>
        {bookingSuccessMsg ? (
          <div className="alert alert-success p-3 rounded-3">{bookingSuccessMsg}</div>
        ) : (
          <form onSubmit={handleBookingSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Select Sharing Type</label>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="form-select fw-semibold"
              >
                {pg.roomTypes?.map((rt) => (
                  <option key={rt.type} value={rt.type}>
                    {rt.type} - ₹{rt.price.toLocaleString()} / month
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Expected Move-in Date</label>
              <input
                type="date"
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <div className="p-3 bg-light rounded-3 mb-4">
              <div className="d-flex justify-content-between text-muted small mb-1">
                <span>Monthly Rent</span>
                <span>₹{pg.price.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between text-muted small mb-1">
                <span>Security Deposit</span>
                <span>₹{(pg.deposit || 15000).toLocaleString()}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold text-dark">
                <span>Total Due at Move-in</span>
                <span className="text-primary">₹{(pg.price + (pg.deposit || 15000)).toLocaleString()}</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 rounded-pill fw-bold">
              Confirm & Submit Request
            </button>
          </form>
        )}
      </Modal>

      {/* Contact Owner Modal */}
      <Modal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} title="Contact Property Owner">
        <div className="text-center p-3">
          <img
            src={pg.owner?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
            alt="Owner"
            className="rounded-circle mb-3"
            width="80"
            height="80"
          />
          <h5 className="fw-bold text-dark mb-1">{pg.owner?.name || 'Rajesh Sharma'}</h5>
          <p className="text-muted small mb-4">Property Manager for {pg.name}</p>

          <div className="d-grid gap-2">
            <a href={`tel:${pg.owner?.phone}`} className="btn btn-success rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2">
              <FaPhoneAlt /> Call {pg.owner?.phone || '+91 98765 43210'}
            </a>
            <a href={`mailto:${pg.owner?.email}`} className="btn btn-outline-primary rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2">
              <FaEnvelope /> Email Owner
            </a>
          </div>
        </div>
      </Modal>

      {/* Write Review Modal */}
      <Modal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} title="Write a Rating & Review">
        <form onSubmit={handleReviewSubmit}>
          <div className="mb-3 text-center">
            <label className="form-label fw-semibold text-dark small d-block">Your Rating</label>
            <RatingComponent value={reviewRating} readOnly={false} onChange={(r) => setReviewRating(r)} size="lg" />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-dark small">Your Feedback / Review</label>
            <textarea
              rows="4"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="form-control"
              placeholder="Share details about room cleanliness, food quality, Wi-Fi speed, and owner behavior..."
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 rounded-pill fw-bold">
            Submit Review
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default PGDetails;
