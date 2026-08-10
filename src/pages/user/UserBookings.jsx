// User Bookings Page Component

import React, { useState } from 'react';
import { usePG } from '../../context/PGContext';
import BookingCard from '../../components/BookingCard';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import { FaDownload, FaFileInvoice, FaCheckCircle, FaBuilding } from 'react-icons/fa';

const UserBookings = () => {
  const { bookings, updateBookingStatus } = usePG();
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'All') return true;
    return b.status === filterStatus;
  });

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking request?')) {
      updateBookingStatus(bookingId, 'Cancelled');
    }
  };

  const handleDownloadInvoice = (booking) => {
    setSelectedInvoice(booking);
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
                <span className="text-muted extra-small">Official Rent Receipt</span>
              </div>
              <div className="text-end">
                <span className="badge bg-success-subtle text-success px-3 py-1 rounded-pill mb-1">PAID RECEIPT</span>
                <span className="text-muted extra-small d-block">Date: {selectedInvoice.bookingDate}</span>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-6">
                <span className="text-muted extra-small fw-bold d-block">TENANT DETAILS</span>
                <h6 className="fw-bold text-dark mb-0">{selectedInvoice.userName}</h6>
                <span className="text-muted small">{selectedInvoice.userEmail}</span>
              </div>
              <div className="col-6 text-end">
                <span className="text-muted extra-small fw-bold d-block">PROPERTY DETAILS</span>
                <h6 className="fw-bold text-dark mb-0">{selectedInvoice.pgName}</h6>
                <span className="text-muted small">{selectedInvoice.location}</span>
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
                  <td>Monthly Security Deposit (Refundable)</td>
                  <td>{selectedInvoice.roomType}</td>
                  <td>₹{(selectedInvoice.deposit || 15000).toLocaleString()}</td>
                </tr>
                <tr>
                  <td>Advance Monthly Rent</td>
                  <td>{selectedInvoice.roomType}</td>
                  <td>₹{(selectedInvoice.monthlyRent || 9500).toLocaleString()}</td>
                </tr>
                <tr className="fw-bold table-active">
                  <td colSpan="2" className="text-end">Total Amount Paid:</td>
                  <td className="text-primary fs-5">
                    ₹{((selectedInvoice.monthlyRent || 9500) + (selectedInvoice.deposit || 15000)).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted extra-small">Thank you for using FindMyPG Portal!</span>
              <button
                onClick={() => {
                  alert('Invoice downloaded as PDF!');
                  setSelectedInvoice(null);
                }}
                className="btn btn-primary gradient-btn rounded-pill px-4"
              >
                <FaDownload className="me-1" /> Download PDF Receipt
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default UserBookings;
