import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaMapMarkerAlt, FaBed, FaMoneyBillWave, FaDownload, FaTimesCircle, FaCheckCircle, FaClock, FaLock, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const BookingCard = ({ booking, onCancel, onDownloadInvoice, isOwner = false, onAccept, onReject, onPay }) => {
  const navigate = useNavigate();
  const pgId = booking.pg?.id || booking.pgId;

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
            <h5 className="fw-bold mb-1">
              {pgId ? (
                <Link to={`/pg/${pgId}`} className="text-dark text-decoration-none hover-primary" title={booking.pg?.name || booking.pgName}>
                  {booking.pg?.name || booking.pgName || 'PG Accommodation'}
                </Link>
              ) : (
                <span className="text-dark">{booking.pg?.name || booking.pgName || 'PG Accommodation'}</span>
              )}
            </h5>
            <p className="text-muted small mb-0 d-flex align-items-center gap-1">
              <FaMapMarkerAlt className="text-primary" /> {booking.pg?.address || booking.location || (booking.pg?.city ? `${booking.pg.area ? `${booking.pg.area}, ` : ''}${booking.pg.city}` : 'Location details in invoice')}
            </p>
            {isOwner ? (
              <p className="text-secondary extra-small mb-0 mt-1">
                <strong>Tenant:</strong> {booking.user?.name || booking.userName || 'Tenant'} | <strong>Contact:</strong> {booking.user?.phone || booking.user?.email || 'N/A'}
              </p>
            ) : (
              <div className="mt-2">
                {booking.status === 'Approved' ? (
                  <div className="d-inline-flex align-items-center gap-2 px-3 py-1 bg-success-subtle border border-success-subtle rounded-pill text-success small fw-semibold flex-wrap">
                    <span>👑 <strong>Owner:</strong> {booking.pg?.owner?.name || 'Property Owner'}</span>
                    <span className="text-muted">|</span>
                    {booking.ownerPhone ? (
                      <a href={`tel:${booking.ownerPhone}`} className="text-success text-decoration-none fw-bold d-inline-flex align-items-center gap-1">
                        <FaPhoneAlt style={{ fontSize: '11px' }} /> {booking.ownerPhone}
                      </a>
                    ) : (
                      <span>📞 Contact unlocked</span>
                    )}
                    {booking.ownerEmail && (
                      <>
                        <span className="text-muted">|</span>
                        <a href={`mailto:${booking.ownerEmail}`} className="text-success text-decoration-none d-inline-flex align-items-center gap-1">
                          <FaEnvelope style={{ fontSize: '11px' }} /> {booking.ownerEmail}
                        </a>
                      </>
                    )}
                  </div>
                ) : (
                  <span className="badge bg-light text-muted border extra-small d-inline-flex align-items-center gap-1">
                    <FaLock style={{ fontSize: '10px' }} /> Owner Contact: Unlocks upon booking approval
                  </span>
                )}
              </div>
            )}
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
              <FaMoneyBillWave className="me-1" /> {booking.paymentStatus || 'Pending'}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-2 border-top">
          <span className="text-muted extra-small">Booked on: {booking.bookingDate}</span>

          <div className="d-flex align-items-center gap-2 flex-wrap">
            {!isOwner && (
              <>
                {/* Invoice available ONLY for Approved/Confirmed bookings */}
                {booking.status === 'Approved' && (
                  <button
                    onClick={() => onDownloadInvoice && onDownloadInvoice(booking)}
                    className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                      booking.paymentStatus === 'Paid' ? 'btn-outline-success' : 'btn-outline-primary'
                    }`}
                  >
                    <FaDownload className="me-1" />
                    {booking.paymentStatus === 'Paid' ? 'Paid Receipt' : 'Invoice (Payment Pending)'}
                  </button>
                )}

                {/* Unconfirmed / Pending bookings: no invoice, show status badge */}
                {booking.status === 'Pending' && (
                  <>
                    <span className="badge bg-light text-muted border extra-small py-2 px-3">
                      ⏳ Invoice generated upon approval
                    </span>
                    <button
                      onClick={() => onCancel && onCancel(booking.id)}
                      className="btn btn-outline-danger btn-sm rounded-pill px-3"
                    >
                      Cancel Request
                    </button>
                  </>
                )}

                {/* Cancelled / Rejected: no invoice generated */}
                {(booking.status === 'Cancelled' || booking.status === 'Rejected') && (
                  <span className="text-muted extra-small">No invoice available (Booking not active)</span>
                )}

                {booking.status === 'Approved' && booking.paymentStatus !== 'Paid' && (
                  <button
                    onClick={() => {
                      if (onPay) {
                        onPay(booking);
                      } else {
                        navigate('/dashboard/bookings', { state: { payBookingId: booking.id } });
                      }
                    }}
                    className="btn btn-success btn-sm rounded-pill px-3 fw-bold"
                  >
                    <FaMoneyBillWave className="me-1" /> Pay Rent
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
