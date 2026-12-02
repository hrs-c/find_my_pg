// Owner Booking Requests Page Component

import React, { useState } from 'react';
import { usePG } from '../../context/PGContext';
import BookingCard from '../../components/BookingCard';
import EmptyState from '../../components/EmptyState';

import { useAuth } from '../../context/AuthContext';

const BookingRequests = () => {
  const { pgs, bookings, updateBookingStatus } = usePG();
  const { currentUser } = useAuth();
  const [filterStatus, setFilterStatus] = useState('All');

  const ownerPGs = pgs.filter((p) => String(p.owner?.id) === String(currentUser?.id) || p.owner?.email === currentUser?.email);
  const ownerBookings = bookings.filter((b) => ownerPGs.some((p) => p.id === b.pg?.id || p.name === (b.pg?.name || b.pgName)));

  const filteredBookings = ownerBookings.filter((b) => {
    if (filterStatus === 'All') return true;
    return b.status === filterStatus;
  });

  return (
    <div className="owner-booking-requests-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">Tenant Booking Requests</h4>
          <p className="text-muted small mb-0">Approve or reject incoming tenant room booking requests.</p>
        </div>

        <div className="btn-group bg-white p-1 rounded-pill shadow-sm border">
          {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`btn btn-sm rounded-pill fw-bold ${filterStatus === st ? 'btn-success' : 'btn-light text-muted'}`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <EmptyState
          iconType="booking"
          title="No Booking Requests Found"
          description="There are no tenant booking requests matching your selected filter."
        />
      ) : (
        filteredBookings.map((b) => (
          <BookingCard
            key={b.id}
            booking={b}
            isOwner={true}
            onAccept={(id) => updateBookingStatus(id, 'Approved')}
            onReject={(id) => updateBookingStatus(id, 'Rejected')}
          />
        ))
      )}
    </div>
  );
};

export default BookingRequests;
