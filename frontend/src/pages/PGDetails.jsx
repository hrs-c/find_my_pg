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
  FaRegCheckCircle,
  FaLock,
  FaCompass,
  FaClock
} from 'react-icons/fa';

const PGDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pgs, bookings, wishlist, toggleWishlist, reviews, createBooking, addReview, loading } = usePG();
  const { currentUser } = useAuth();

  const pg = pgs.find((p) => String(p.id) === String(id));

  // Check if current user has an approved or pending booking for this PG
  const userApprovedBooking = bookings?.find(
    (b) =>
      String(b.pg?.id || b.pgId) === String(id) &&
      (String(b.user?.id) === String(currentUser?.id) || (currentUser?.name && b.userName === currentUser?.name)) &&
      b.status === 'Approved'
  );

  const userPendingBooking = bookings?.find(
    (b) =>
      String(b.pg?.id || b.pgId) === String(id) &&
      (String(b.user?.id) === String(currentUser?.id) || (currentUser?.name && b.userName === currentUser?.name)) &&
      b.status === 'Pending'
  );

  const existingActiveBooking = userPendingBooking || userApprovedBooking;

  // Compute a default move-in date 30 days from today
  const defaultMoveIn = new Date();
  defaultMoveIn.setDate(defaultMoveIn.getDate() + 30);
  const defaultMoveInStr = defaultMoveIn.toISOString().split('T')[0];

  // Form states
  const [selectedRoom, setSelectedRoom] = useState(pg?.roomTypes?.[0]?.type || 'Double Sharing');
  const [moveInDate, setMoveInDate] = useState(defaultMoveInStr);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState('');
  const [bookingErrorMsg, setBookingErrorMsg] = useState('');

  // Modals state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading PG property details...</p>
      </div>
    );
  }

  if (!pg) {
    return (
      <div className="container py-5 text-center">
        <div className="display-1 fw-bold text-muted">🏠</div>
        <h3 className="fw-bold text-dark mt-3">PG Property Not Found</h3>
        <p className="text-muted mb-4">The PG you're looking for doesn't exist or may have been removed.</p>
        <Link to="/search" className="btn btn-primary gradient-btn rounded-pill px-4">Browse All PGs</Link>
      </div>
    );
  }

  const pgReviews = reviews.filter((r) => String(r.pg?.id || r.pgId) === String(pg.id));
  const isWishlisted = wishlist.some((wId) => String(wId) === String(pg.id));

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingErrorMsg('');
    if (existingActiveBooking) {
      setBookingErrorMsg('You already have an active booking request for this PG property.');
      return;
    }
    const matchedRoom = pg.roomTypes?.find((r) => r.type === selectedRoom);

    try {
      await createBooking({
        pgId: pg.id,
        pgName: pg.name,
        location: `${pg.area}, ${pg.city}`,
        userId: currentUser?.id,
        userName: currentUser?.name || 'Prayag Gohil',
        userEmail: currentUser?.email || 'user@example.com',
        roomType: selectedRoom,
        monthlyRent: matchedRoom ? matchedRoom.price : pg.price,
        deposit: matchedRoom ? matchedRoom.price : pg.price,
        moveInDate
      });

      setBookingSuccessMsg('Booking Request Submitted Successfully! Owner will verify your request.');
      setTimeout(() => {
        setBookingSuccessMsg('');
        setIsBookingModalOpen(false);
        navigate('/dashboard/bookings');
      }, 1500);
    } catch (err) {
      setBookingErrorMsg(err?.response?.data?.message || err?.response?.data || 'Failed to submit booking request. You may already have an active request.');
    }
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
              <RatingComponent value={pg.rating} reviewsCount={pgReviews.length} showText={true} />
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
                      <h4 className="fw-extrabold text-primary mb-1">₹{(rt.price || 0).toLocaleString()}</h4>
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

            {/* Embedded Interactive Map in Same Space */}
            <div className="card custom-card border-0 p-4 mb-4 bg-white shadow-sm rounded-4">
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                  <h4 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                    <FaMapMarkerAlt className="text-primary" /> Location & Surroundings
                  </h4>
                  <p className="text-muted small mb-0">{pg.address || `${pg.name}, ${pg.city}`}</p>
                </div>
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill small fw-semibold">
                  <FaCompass className="me-1" /> Live Map
                </span>
              </div>

              {/* Embedded Google Map right inside the card */}
              <div className="position-relative rounded-4 overflow-hidden border shadow-sm mb-3" style={{ height: '360px', background: '#f8fafc' }}>
                <iframe
                  title={`Map location for ${pg.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(pg.address ? `${pg.address}, ${pg.city || ''}` : `${pg.name}, ${pg.city || ''}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                ></iframe>
              </div>

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-2 border-top">
                <div className="text-muted extra-small d-flex align-items-center gap-3 flex-wrap">
                  <span>🚇 5 mins from Metro Station</span>
                  <span>🚌 2 mins from Bus Stop</span>
                  <span>🏢 10 mins from Tech Park</span>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(pg.address ? `${pg.address}, ${pg.city || ''}` : `${pg.name}, ${pg.city || ''}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary small text-decoration-none fw-semibold"
                >
                  Get Directions &rarr;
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
                  <h2 className="display-6 fw-extrabold text-primary mb-0">₹{(pg.price || 0).toLocaleString()}</h2>
                  <span className="text-muted small">/ month</span>
                </div>
                <div className="text-muted small mb-3">
                  Security Deposit: <strong className="text-dark">₹{(pg.price || 0).toLocaleString()}</strong> (Refundable)
                </div>

                <div className="d-grid gap-2 mb-4">
                  {userPendingBooking ? (
                    <div className="p-3 bg-warning-subtle border border-warning rounded-4 text-center">
                      <div className="fw-bold text-warning-emphasis mb-1 d-flex align-items-center justify-content-center gap-1">
                        <FaClock /> Request Already Sent (Pending)
                      </div>
                      <p className="text-muted extra-small mb-2">
                        Your booking request is awaiting owner approval. You cannot send duplicate requests for this PG.
                      </p>
                      <Link to="/dashboard/bookings" className="btn btn-warning btn-sm rounded-pill fw-bold px-3">
                        View My Booking Request
                      </Link>
                    </div>
                  ) : userApprovedBooking ? (
                    <div className="p-3 bg-success-subtle border border-success rounded-4 text-center">
                      <div className="fw-bold text-success mb-1 d-flex align-items-center justify-content-center gap-1">
                        <FaCheckCircle /> Booking Approved
                      </div>
                      <p className="text-muted extra-small mb-2">
                        You have an active approved booking for this PG.
                      </p>
                      <Link to="/dashboard/bookings" className="btn btn-success btn-sm rounded-pill fw-bold px-3">
                        {userApprovedBooking.paymentStatus === 'Paid' ? 'View Paid Receipt' : 'Pay Rent & View Invoice'}
                      </Link>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        if (!currentUser) {
                          alert('Please login or sign up to make a booking request.');
                          navigate('/login');
                          return;
                        }
                        setBookingErrorMsg('');
                        setIsBookingModalOpen(true);
                      }} 
                      className="btn btn-primary gradient-btn btn-lg rounded-pill fw-bold"
                    >
                      Send Booking Request
                    </button>
                  )}

                  <button onClick={() => setIsContactModalOpen(true)} className="btn btn-outline-secondary btn-lg rounded-pill fw-bold">
                    {userApprovedBooking ? (
                      <span className="text-success"><FaPhoneAlt className="me-2" />Contact Owner</span>
                    ) : (
                      <span><FaLock className="me-2 text-muted" />Contact Owner</span>
                    )}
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
                      <h6 className="fw-bold mb-0 text-dark">{pg.owner?.name || 'Verified Owner'}</h6>
                      <div className="d-flex align-items-center gap-2 mt-1 flex-wrap">
                        <span className="badge bg-success-subtle text-success extra-small">Verified Partner</span>
                        {userApprovedBooking ? (
                          <span className="badge bg-success text-white extra-small">Contact Unlocked</span>
                        ) : (
                          <span className="badge bg-secondary-subtle text-secondary extra-small d-inline-flex align-items-center">
                            <FaLock className="me-1" style={{ fontSize: '9px' }} /> Phone Protected
                          </span>
                        )}
                      </div>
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
            {bookingErrorMsg && (
              <div className="alert alert-danger p-2 mb-3 rounded-3 small fw-semibold">
                ⚠️ {bookingErrorMsg}
              </div>
            )}
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Select Sharing Type</label>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="form-select fw-semibold"
              >
                {pg.roomTypes?.map((rt) => (
                  <option key={rt.type} value={rt.type}>
                    {rt.type} - ₹{(rt.price || 0).toLocaleString()} / month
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
                <span>₹{(pg.roomTypes?.find((r) => r.type === selectedRoom)?.price || pg.price || 0).toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between text-muted small mb-1">
                <span>Security Deposit</span>
                <span>₹{(pg.roomTypes?.find((r) => r.type === selectedRoom)?.price || pg.price || 0).toLocaleString()}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold text-dark">
                <span>Total Due at Move-in</span>
                <span className="text-primary">₹{((pg.roomTypes?.find((r) => r.type === selectedRoom)?.price || pg.price || 0) * 2).toLocaleString()}</span>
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
            className="rounded-circle mb-3 border shadow-sm"
            width="80"
            height="80"
          />
          <h5 className="fw-bold text-dark mb-1">{pg.owner?.name || 'Verified PG Owner'}</h5>
          <p className="text-muted small mb-3">Property Manager for {pg.name}</p>

          {userApprovedBooking ? (
            <div>
              <div className="alert alert-success d-flex align-items-center gap-2 mb-3 rounded-4 py-2 px-3 small text-start">
                <FaCheckCircle className="text-success fs-5 flex-shrink-0" />
                <div>
                  <strong>Booking Approved:</strong> Direct owner contact is unlocked for your verified stay!
                </div>
              </div>
              <div className="d-grid gap-2">
                <a
                  href={`tel:${userApprovedBooking.ownerPhone || pg.owner?.phone}`}
                  className="btn btn-success rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                >
                  <FaPhoneAlt /> Call {userApprovedBooking.ownerPhone || 'Owner'}
                </a>
                {userApprovedBooking.ownerEmail && (
                  <a
                    href={`mailto:${userApprovedBooking.ownerEmail}`}
                    className="btn btn-outline-primary rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
                  >
                    <FaEnvelope /> Email ({userApprovedBooking.ownerEmail})
                  </a>
                )}
              </div>
            </div>
          ) : userPendingBooking ? (
            <div>
              <div className="alert alert-warning text-start mb-3 rounded-4 py-3 px-3 small border-0 bg-warning-subtle text-warning-emphasis">
                <div className="fw-bold mb-1 d-flex align-items-center gap-2">
                  <FaLock /> Booking Request Pending Approval
                </div>
                <div>
                  Your booking request (Ref: <strong>{userPendingBooking.bookingReference || `#BK-${userPendingBooking.id}`}</strong>) is under review.
                </div>
                <div className="mt-2 text-muted">
                  Owner contact details will unlock immediately once approved by the owner.
                </div>
              </div>
              <div className="p-3 bg-light border rounded-3 mb-3 text-start">
                <div className="text-muted extra-small fw-bold mb-1">PROTECTED OWNER CONTACT</div>
                <div className="text-dark fw-bold font-monospace fs-6">📞 +91 98••••••••</div>
                <div className="text-muted extra-small">Direct phone numbers are hidden to protect privacy.</div>
              </div>
              <button
                onClick={() => {
                  setIsContactModalOpen(false);
                  navigate('/user/bookings');
                }}
                className="btn btn-outline-primary rounded-pill w-100 py-2 fw-bold"
              >
                Track Booking Status in Dashboard
              </button>
            </div>
          ) : (
            <div>
              <div className="alert alert-info text-start mb-3 rounded-4 py-3 px-3 small border-0 bg-primary-subtle text-primary-emphasis">
                <div className="fw-bold mb-1 d-flex align-items-center gap-2">
                  <FaLock /> Owner Phone Number Protected
                </div>
                <div>
                  To prevent unauthorized calls and ensure secure booking records, direct owner phone numbers are revealed <strong>only after your Booking Request is approved</strong>.
                </div>
              </div>
              <div className="p-3 bg-light border rounded-3 mb-3 text-start">
                <div className="text-muted extra-small fw-bold mb-1">PROTECTED OWNER CONTACT</div>
                <div className="text-dark fw-bold font-monospace fs-6">📞 +91 98••••••••</div>
                <div className="text-muted extra-small">Guarantees safe, verified transactions with digital invoice protection.</div>
              </div>
              {currentUser ? (
                <button
                  onClick={() => {
                    setIsContactModalOpen(false);
                    setIsBookingModalOpen(true);
                  }}
                  className="btn btn-primary gradient-btn rounded-pill w-100 py-2 fw-bold"
                >
                  Submit Booking Request to Unlock Contact
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsContactModalOpen(false);
                    navigate('/login');
                  }}
                  className="btn btn-primary rounded-pill w-100 py-2 fw-bold"
                >
                  Login to Request Booking & Unlock Contact
                </button>
              )}
            </div>
          )}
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
