// Reusable Booking Card Component

import React from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaBed, FaMoneyBillWave, FaDownload, FaTimesCircle, FaCheckCircle, FaClock } from 'react-icons/fa';

const BookingCard = ({ booking, onCancel, onDownloadInvoice, isOwner = false, onAccept, onReject }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="badge bg-success-subtle text-success border border-success rounded-pill px-3 py-1"><FaCheckCircle className="me-1" /> Approved</span>;
      case 'Rejected':
        return <span className="badge bg-danger-subtle text-danger border border-danger rounded-pill px-3 py-1"><FaTimesCircle className="me-1" /> Rejected</span>;
      case 'Cancelled':
        return <span className="badge bg-secondary-subtle text-secondary border border-secondary rounded-pill px-3 py-1">Cancelled</span>;
      default:
        return <span className="badge bg-warning-subtle text-warning-emphasis border border-warning rounded-pill px-3 py-1"><FaClock className="me-1" /> Pending</span>;
    }
  };

  return (
    <div className="card custom-card border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
          <div>
            <span className="text-muted extra-small fw-bold">BOOKING ID: #{booking.id}</span>
            <h5 className="fw-bold text-dark mb-1">{booking.pgName}</h5>
            <p className="text-muted small mb-0 d-flex align-items-center gap-1">
              <FaMapMarkerAlt className="text-primary" /> {booking.location}
            </p>
          </div>
          <div>{getStatusBadge(booking.status)}</div>
        </div>

        <div className="row g-3 bg-light p-3 rounded-3 mb-3">
          <div className="col-md-3 col-6">
            <span className="text-muted extra-small d-block">Room Sharing</span>
            <span className="fw-semibold text-dark small"><FaBed className="me-1 text-primary" /> {booking.roomType}</span>
          </div>
          <div className="col-md-3 col-6">
            <span className="text-muted extra-small d-block">Monthly Rent</span>
            <span className="fw-bold text-primary small">₹{booking.monthlyRent?.toLocaleString()} / mo</span>
          </div>
          <div className="col-md-3 col-6">
            <span className="text-muted extra-small d-block">Move-in Date</span>
            <span className="fw-semibold text-dark small"><FaCalendarAlt className="me-1 text-primary" /> {booking.moveInDate}</span>
          </div>
          <div className="col-md-3 col-6">
            <span className="text-muted extra-small d-block">Payment Status</span>
            <span className={`fw-bold small ${booking.paymentStatus === 'Paid' ? 'text-success' : 'text-danger'}`}>
              <FaMoneyBillWave className="me-1" /> {booking.paymentStatus}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-2 border-top">
          <span className="text-muted extra-small">Booked on: {booking.bookingDate}</span>

          <div className="d-flex gap-2">
            {!isOwner && (
              <>
                <button
                  onClick={() => onDownloadInvoice && onDownloadInvoice(booking)}
                  className="btn btn-outline-primary btn-sm rounded-pill px-3"
                >
                  <FaDownload className="me-1" /> Invoice
                </button>
                {booking.status === 'Pending' && (
                  <button
                    onClick={() => onCancel && onCancel(booking.id)}
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                  >
                    Cancel Booking
                  </button>
                )}
              </>
            )}

            {isOwner && booking.status === 'Pending' && (
              <>
                <button
                  onClick={() => onAccept && onAccept(booking.id)}
                  className="btn btn-success btn-sm rounded-pill px-3"
                >
                  Accept Request
                </button>
                <button
                  onClick={() => onReject && onReject(booking.id)}
                  className="btn btn-outline-danger btn-sm rounded-pill px-3"
                >
                  Reject Request
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
