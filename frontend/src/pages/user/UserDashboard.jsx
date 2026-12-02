// User Dashboard Overview Page Component

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { usePG } from '../../context/PGContext';
import PGCard from '../../components/PGCard';
import BookingCard from '../../components/BookingCard';
import Modal from '../../components/Modal';
import { FaBookmark, FaHeart, FaCreditCard, FaStar, FaArrowRight, FaUser, FaClock, FaCheckCircle, FaHome } from 'react-icons/fa';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  const { pgs, wishlist, bookings, updateBookingPaymentStatus, updateBookingStatus } = usePG();
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [activeBookingForPay, setActiveBookingForPay] = useState(null);
  const [payAmount, setPayAmount] = useState('9500');
  const [payMethod, setPayMethod] = useState('UPI / GPay');
  const [paySuccessMsg, setPaySuccessMsg] = useState('');
  const [payErrorMsg, setPayErrorMsg] = useState('');

  const userBookings = bookings.filter((b) => String(b.user?.id) === String(currentUser?.id) || b.userName === currentUser?.name);
  const wishlistedPGs = pgs.filter((p) => wishlist.some(id => String(id) === String(p.id)));

  const handleMakePayment = async (e) => {
    e.preventDefault();
    setPayErrorMsg('');
    if (activeBookingForPay) {
      try {
        await updateBookingPaymentStatus(activeBookingForPay.id, 'Paid');
        await apiClient.post('/payments', {
          booking: { id: activeBookingForPay.id },
          amount: Number(payAmount),
          type: 'Rent + Security Deposit',
          method: payMethod,
          status: 'Success'
        });

        setPaySuccessMsg('Payment Successful! You can now download the invoice.');
        setTimeout(() => {
          setPaySuccessMsg('');
          setIsPayModalOpen(false);
          setActiveBookingForPay(null);
        }, 1500);
      } catch (err) {
        console.error("Payment failed", err);
        setPayErrorMsg('Failed to process payment. Please try again.');
      }
    }
  };

  return (
    <div className="user-dashboard-overview">
      {/* Welcome Banner */}
      <div className="card custom-card border-0 p-4 mb-4 bg-gradient-primary text-white shadow-lg rounded-4" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #312e81 100%)' }}>
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <span className="badge bg-white bg-opacity-20 text-warning px-3 py-1 rounded-pill mb-2 fw-bold">
              Tenant Dashboard
            </span>
            <h2 className="fw-extrabold mb-1">Welcome back, {currentUser?.name}!</h2>
            <p className="mb-0 text-light opacity-75">
              Manage your active PG bookings, saved wishlist items, rent payments, and tenant reviews.
            </p>
          </div>
          <div className="d-flex gap-2">
            <Link to="/" className="btn btn-light text-primary font-bold rounded-pill px-4 shadow-sm d-flex align-items-center gap-2">
              <FaHome /> Go to Home Page
            </Link>
            <Link to="/search" className="btn btn-warning text-dark font-bold rounded-pill px-4 shadow">
              Explore PGs
            </Link>
          </div>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
                <FaBookmark size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">TOTAL BOOKINGS</span>
                <h3 className="fw-extrabold text-dark mb-0">{userBookings.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-circle">
                <FaHeart size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">WISHLISTED PGS</span>
                <h3 className="fw-extrabold text-dark mb-0">{wishlistedPGs.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle">
                <FaCreditCard size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">ACTIVE RENT DUE</span>
                <h3 className="fw-extrabold text-success mb-0">₹9,500</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle">
                <FaStar size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">TENANT STATUS</span>
                <h3 className="fw-bold text-dark mb-0 fs-6">Verified</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Recent Booking Section */}
        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">My Recent Bookings</h5>
            <Link to="/dashboard/bookings" className="text-primary text-decoration-none fw-semibold small d-flex align-items-center gap-1">
              View All <FaArrowRight size={12} />
            </Link>
          </div>

          {userBookings.length === 0 ? (
            <div className="card custom-card border-0 p-4 text-center bg-white shadow-sm rounded-4">
              <p className="text-muted mb-0">You have no active PG booking requests.</p>
            </div>
          ) : (
            userBookings.slice(0, 2).map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                onPay={(booking) => {
                  setActiveBookingForPay(booking);
                  setPayAmount(String((booking.monthlyRent || 9500) + (booking.deposit || booking.monthlyRent || 9500)));
                  setIsPayModalOpen(true);
                }}
                onCancel={async (bookingId) => {
                  try {
                    await updateBookingStatus(bookingId, 'Cancelled');
                  } catch (err) {
                    console.error(err);
                  }
                }}
              />
            ))
          )}
        </div>

        {/* Wishlist Quick Access */}
        <div className="col-lg-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">Saved Wishlist PGs</h5>
            <Link to="/dashboard/wishlist" className="text-primary text-decoration-none fw-semibold small d-flex align-items-center gap-1">
              View Wishlist ({wishlist.length}) <FaArrowRight size={12} />
            </Link>
          </div>

          {wishlistedPGs.length === 0 ? (
            <div className="card custom-card border-0 p-4 text-center bg-white shadow-sm rounded-4">
              <p className="text-muted mb-0">Your wishlist is empty. Browse PGs and save your favorites!</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {wishlistedPGs.slice(0, 2).map((pg) => (
                <div key={pg.id} className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
                  <div className="d-flex gap-3 align-items-center">
                    <Link to={`/pg/${pg.id}`}>
                      <img src={pg.images?.[0]} alt={pg.name} className="rounded-3 object-fit-cover" style={{ width: '80px', height: '70px' }} />
                    </Link>
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1 text-truncate" style={{ maxWidth: '180px' }}>
                        <Link to={`/pg/${pg.id}`} className="text-dark text-decoration-none hover-primary" title={pg.name}>
                          {pg.name}
                        </Link>
                      </h6>
                      <span className="text-muted extra-small d-block">{pg.area}, {pg.city}</span>
                      <span className="fw-bold text-primary small">₹{(pg.price || 0).toLocaleString()} / mo</span>
                    </div>
                    <Link to={`/pg/${pg.id}`} className="btn btn-outline-primary btn-sm rounded-pill px-3">
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Make Payment Modal */}
      <Modal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} title="Make Online Rent Payment">
        {paySuccessMsg ? (
          <div className="alert alert-success p-3 rounded-4 text-center">
            <FaCheckCircle className="display-4 text-success mb-2" />
            <h5 className="fw-bold">{paySuccessMsg}</h5>
          </div>
        ) : (
          <form onSubmit={handleMakePayment}>
            {payErrorMsg && (
              <div className="alert alert-danger py-2 px-3 rounded-3 small fw-semibold">
                {payErrorMsg}
              </div>
            )}
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Select Property</label>
              <select className="form-select bg-light" disabled>
                <option>{activeBookingForPay?.pg?.name || activeBookingForPay?.pgName || 'My Active Booking'}</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Total Amount (Rent + Security Deposit)</label>
              <input
                type="number"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="form-control bg-light fw-bold text-primary fs-5"
                required
                readOnly
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark small">Payment Method</label>
              <div className="row g-2">
                {['UPI / GPay', 'Credit / Debit Card', 'Net Banking'].map((m) => (
                  <div key={m} className="col-4">
                    <div
                      onClick={() => setPayMethod(m)}
                      className={`p-2 rounded-3 border text-center cursor-pointer extra-small fw-bold ${payMethod === m ? 'bg-primary text-white border-primary' : 'bg-light text-dark'
                        }`}
                    >
                      {m}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-success rounded-pill py-2 w-100 fw-bold">
              Confirm Payment of ₹{Number(payAmount).toLocaleString()}
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default UserDashboard;
