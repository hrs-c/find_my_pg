import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import apiClient from '../../api/client';
import { usePG } from '../../context/PGContext';
import { useAuth } from '../../context/AuthContext';
import BookingCard from '../../components/BookingCard';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { generateInvoicePDF } from '../../utils/invoicePdf';
import { FaDownload, FaFileInvoice, FaCheckCircle, FaBuilding, FaPrint } from 'react-icons/fa';

const UserBookings = () => {
  const { bookings, updateBookingStatus, updateBookingPaymentStatus } = usePG();
  const { currentUser } = useAuth();
  const location = useLocation();
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState('9500');
  const [payMethod, setPayMethod] = useState('UPI / GPay');
  const [paySuccessMsg, setPaySuccessMsg] = useState('');
  const [activeBookingForPay, setActiveBookingForPay] = useState(null);

  const userBookings = bookings.filter(b => String(b.user?.id) === String(currentUser?.id) || b.userName === currentUser?.name);

  useEffect(() => {
    if (location.state?.payBookingId && bookings.length > 0) {
      const target = bookings.find(b => String(b.id) === String(location.state.payBookingId));
      if (target && target.status === 'Approved' && target.paymentStatus !== 'Paid') {
        setActiveBookingForPay(target);
        setPayAmount(String((target.monthlyRent || 9500) + (target.deposit || target.monthlyRent || 9500)));
        setIsPayModalOpen(true);
      }
    }
  }, [location.state, bookings]);

  const filteredBookings = userBookings.filter((b) => {
    if (filterStatus === 'All') return true;
    return b.status === filterStatus;
  });

  const [cancelError, setCancelError] = useState('');
  const [cancelSuccess, setCancelSuccess] = useState('');

  const handleCancelBooking = async (bookingId) => {
    setCancelError('');
    setCancelSuccess('');
    try {
      await updateBookingStatus(bookingId, 'Cancelled');
      setCancelSuccess('Booking cancelled successfully.');
      setTimeout(() => setCancelSuccess(''), 3000);
    } catch (err) {
      setCancelError(err?.response?.data?.message || 'Failed to cancel booking. Please try again.');
      setTimeout(() => setCancelError(''), 4000);
    }
  };

  const [payErrorMsg, setPayErrorMsg] = useState('');

  const handleMakePayment = async (e) => {
    e.preventDefault();
    setPayErrorMsg('');
    if (activeBookingForPay) {
      try {
        // Update the payment status in the backend to Paid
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

  const handleDownloadInvoice = (booking) => {
    setSelectedInvoice(booking);
  };

  const handlePrintInvoice = (booking) => {
    generateInvoicePDF(booking, currentUser);
  };

  return (
    <div className="user-bookings-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">My Booking History & Status</h4>
          <p className="text-muted small mb-0">Track move-in dates, approval statuses, and invoices.</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="btn-group bg-white p-1 rounded-pill shadow-sm border">
          {['All', 'Approved', 'Pending', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`btn btn-sm rounded-pill fw-bold ${filterStatus === st ? 'btn-primary' : 'btn-light text-muted'}`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {cancelSuccess && (
        <div className="alert alert-success py-2 px-3 rounded-4 mb-3 d-flex align-items-center gap-2 small fw-semibold">
          ✅ {cancelSuccess}
        </div>
      )}
      {cancelError && (
        <div className="alert alert-danger py-2 px-3 rounded-4 mb-3 d-flex align-items-center gap-2 small fw-semibold">
          ❌ {cancelError}
        </div>
      )}

      {filteredBookings.length === 0 ? (
        <EmptyState
          iconType="booking"
          title={`No ${filterStatus !== 'All' ? filterStatus : ''} Bookings Found`}
          description="You don't have any booking requests matching this status."
          actionText="Search PGs to Book"
          actionLink="/search"
        />
      ) : (
        filteredBookings.map((b) => (
          <BookingCard
            key={b.id}
            booking={b}
            onCancel={handleCancelBooking}
            onDownloadInvoice={handleDownloadInvoice}
            onPay={(booking) => {
              setActiveBookingForPay(booking);
              setPayAmount(String((booking.monthlyRent || 9500) + (booking.deposit || booking.monthlyRent || 9500)));
              setIsPayModalOpen(true);
            }}
          />
        ))
      )}

      {/* Invoice Download Simulation Modal */}
      {selectedInvoice && (
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Booking Invoice - #${selectedInvoice.id}`}
          size="lg"
        >
          <div className="p-3 border rounded-4 bg-white" id="printableInvoice">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
              <div>
                <h4 className="fw-extrabold text-primary mb-0 d-flex align-items-center gap-2">
                  <FaBuilding /> FindMyPG Invoice
                </h4>
                <span className="text-muted extra-small">
                  {selectedInvoice.paymentStatus === 'Paid' ? 'Official Payment Receipt' : 'Invoice & Payment Notice'}
                </span>
              </div>
              <div className="text-end">
                {selectedInvoice.paymentStatus === 'Paid' ? (
                  <span className="badge bg-success-subtle text-success border border-success px-3 py-1 rounded-pill mb-1 fw-bold">
                    ✓ PAID RECEIPT
                  </span>
                ) : (
                  <span className="badge bg-warning-subtle text-warning-emphasis border border-warning px-3 py-1 rounded-pill mb-1 fw-bold">
                    ⏳ PAYMENT PENDING
                  </span>
                )}
                <span className="text-muted extra-small d-block">Booking Date: {selectedInvoice.bookingDate}</span>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-6">
                <span className="text-muted extra-small fw-bold d-block">TENANT DETAILS</span>
                <h6 className="fw-bold text-dark mb-0">{selectedInvoice.user?.name || selectedInvoice.userName || currentUser?.name || 'Tenant'}</h6>
                <span className="text-muted small">{selectedInvoice.user?.email || selectedInvoice.userEmail || currentUser?.email || 'N/A'}</span>
              </div>
              <div className="col-6 text-end">
                <span className="text-muted extra-small fw-bold d-block">PROPERTY DETAILS</span>
                <h6 className="fw-bold mb-0">
                  {selectedInvoice.pg?.id || selectedInvoice.pgId ? (
                    <Link
                      to={`/pg/${selectedInvoice.pg?.id || selectedInvoice.pgId}`}
                      className="text-dark text-decoration-none hover-primary"
                      title={selectedInvoice.pg?.name || selectedInvoice.pgName}
                    >
                      {selectedInvoice.pg?.name || selectedInvoice.pgName || 'PG Accommodation'}
                    </Link>
                  ) : (
                    <span className="text-dark">{selectedInvoice.pg?.name || selectedInvoice.pgName || 'PG Accommodation'}</span>
                  )}
                </h6>
                <span className="text-muted small">{selectedInvoice.pg?.address || selectedInvoice.location || (selectedInvoice.pg?.city ? `${selectedInvoice.pg.area ? `${selectedInvoice.pg.area}, ` : ''}${selectedInvoice.pg.city}` : 'Property Address')}</span>
              </div>
            </div>

            <table className="table table-bordered align-middle text-center mb-4">
              <thead className="table-light">
                <tr>
                  <th>Description</th>
                  <th>Room Type</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Refundable Security Deposit</td>
                  <td>{selectedInvoice.roomType}</td>
                  <td>₹{(selectedInvoice.deposit || selectedInvoice.monthlyRent || 9500).toLocaleString()}</td>
                </tr>
                <tr>
                  <td>Advance Monthly Rent</td>
                  <td>{selectedInvoice.roomType}</td>
                  <td>₹{(selectedInvoice.monthlyRent || 9500).toLocaleString()}</td>
                </tr>
                <tr className="fw-bold table-active">
                  <td colSpan="2" className="text-end">
                    {selectedInvoice.paymentStatus === 'Paid' ? 'Total Amount Paid:' : 'Total Amount Payable / Due:'}
                  </td>
                  <td className="text-primary fs-5">
                    ₹{((selectedInvoice.monthlyRent || 9500) + (selectedInvoice.deposit || selectedInvoice.monthlyRent || 9500)).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <span className="text-muted extra-small">Thank you for choosing FindMyPG!</span>
              <div className="d-flex gap-2 align-items-center flex-wrap">
                {selectedInvoice.paymentStatus !== 'Paid' && (
                  <button
                    onClick={() => {
                      const inv = selectedInvoice;
                      setSelectedInvoice(null);
                      setActiveBookingForPay(inv);
                      const rent = Number(inv.monthlyRent || 9500);
                      const dep = Number(inv.deposit || rent);
                      setPayAmount(String(rent + dep));
                      setIsPayModalOpen(true);
                    }}
                    className="btn btn-success rounded-pill px-3 fw-bold"
                  >
                    Pay Now
                  </button>
                )}
                <button
                  onClick={() => handlePrintInvoice(selectedInvoice)}
                  className="btn btn-outline-primary rounded-pill px-3"
                >
                  <FaPrint className="me-1" /> Print
                </button>
                <button
                  onClick={() => {
                    generateInvoicePDF(selectedInvoice, currentUser);
                    setSelectedInvoice(null);
                  }}
                  className="btn btn-primary gradient-btn rounded-pill px-3"
                >
                  <FaDownload className="me-1" /> Download PDF
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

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

export default UserBookings;
