// Owner Dashboard Overview Page Component

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePG } from '../../context/PGContext';
import BookingCard from '../../components/BookingCard';
import { FaBuilding, FaCalendarCheck, FaMoneyBillWave, FaChartPie, FaPlus, FaArrowRight, FaCheckCircle, FaUserFriends } from 'react-icons/fa';

const OwnerDashboard = () => {
  const { currentUser } = useAuth();
  const { pgs, bookings, updateBookingStatus } = usePG();

  // Owner's listings and bookings
  const ownerPGs = pgs.filter((p) => String(p.owner?.id) === String(currentUser?.id) || p.owner?.email === currentUser?.email);
  const ownerBookings = bookings.filter((b) => ownerPGs.some((p) => String(p.id) === String(b.pg?.id) || p.name === (b.pg?.name || b.pgName)));
  const pendingBookings = ownerBookings.filter((b) => b.status === 'Pending');

  return (
    <div className="owner-dashboard-overview">
      {/* Welcome Banner */}
      <div className="card custom-card border-0 p-4 mb-4 text-white shadow-lg rounded-4" style={{ background: 'linear-gradient(135deg, #059669 0%, #064e3b 100%)' }}>
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <span className="badge bg-white bg-opacity-20 text-white px-3 py-1 rounded-pill mb-2 fw-bold">
              Property Partner Dashboard
            </span>
            <h2 className="fw-extrabold mb-1">Welcome, {currentUser?.name}!</h2>
            <p className="mb-0 text-light opacity-75">
              Manage your PG properties, review tenant booking requests, and track monthly rent revenue.
            </p>
          </div>
          <Link to="/owner/add-pg" className="btn btn-light text-success font-bold rounded-pill px-4 shadow d-flex align-items-center gap-2">
            <FaPlus /> Add New PG Property
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-3 mb-4">
        <div className="col-md-4 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle">
                <FaBuilding size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">TOTAL PROPERTIES</span>
                <h3 className="fw-extrabold text-dark mb-0">{ownerPGs.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle">
                <FaCalendarCheck size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">PENDING REQUESTS</span>
                <h3 className="fw-extrabold text-warning mb-0">{pendingBookings.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 col-12">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
                <FaUserFriends size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">TOTAL BOOKINGS</span>
                <h3 className="fw-extrabold text-primary mb-0">{ownerBookings.length}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Pending Booking Requests Action Card */}
        <div className="col-lg-7">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">Pending Tenant Booking Requests</h5>
            <Link to="/owner/bookings" className="text-success text-decoration-none fw-semibold small d-flex align-items-center gap-1">
              View All ({bookings.length}) <FaArrowRight size={12} />
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="card custom-card border-0 p-4 text-center bg-white shadow-sm rounded-4">
              <p className="text-muted mb-0">No booking requests currently pending.</p>
            </div>
          ) : (
            bookings.slice(0, 2).map((b) => (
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

        {/* My PG Properties Quick Overview */}
        <div className="col-lg-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">My Listed Properties</h5>
            <Link to="/owner/manage-pg" className="text-success text-decoration-none fw-semibold small d-flex align-items-center gap-1">
              Manage All ({ownerPGs.length}) <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="d-flex flex-column gap-3">
            {ownerPGs.slice(0, 2).map((pg) => (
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
                    <span className="badge bg-success-subtle text-success small">{pg.availableBeds} Beds Free</span>
                  </div>
                  <Link to="/owner/manage-pg" className="btn btn-outline-success btn-sm rounded-pill px-3">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
