
import React from 'react';
import { Link } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import { MOCK_USERS } from '../../data/mockData';
import {
  FaUserShield,
  FaUsers,
  FaUserTie,
  FaBuilding,
  FaCalendarCheck,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';
import EmptyState from '../../components/EmptyState';

const AdminDashboard = () => {
  // Access global PG properties and booking data from context
  const { pgs, bookings } = usePG();

  // Dynamically calculate metrics from dataset (No hardcoded metrics)
  const totalTenantsCount = MOCK_USERS.filter((user) => user.role === 'USER').length;
  const totalOwnersCount = MOCK_USERS.filter((user) => user.role === 'OWNER').length;

  return (
    <div className="admin-dashboard-overview">


      {/* ---------------------------------------------------------------------- */}
      {/* SECTION 2: Dynamic System Metric Stat Cards                            */}
      {/* ---------------------------------------------------------------------- */}
      <div className="row g-3 mb-4">
        {/* Card 1: Total Registered Tenants */}
        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle">
                <FaUsers size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">TOTAL TENANTS</span>
                <h3 className="fw-extrabold text-dark mb-0">{totalTenantsCount}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Verified PG Owners */}
        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle">
                <FaUserTie size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">VERIFIED OWNERS</span>
                <h3 className="fw-extrabold text-success mb-0">{totalOwnersCount}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Total Active PG Listings */}
        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle">
                <FaBuilding size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">ACTIVE LISTINGS</span>
                <h3 className="fw-extrabold text-dark mb-0">{pgs.length}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Total System Bookings */}
        <div className="col-md-3 col-6">
          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-info bg-opacity-10 text-info p-3 rounded-circle">
                <FaCalendarCheck size={24} />
              </div>
              <div>
                <span className="text-muted extra-small d-block fw-bold">SYSTEM BOOKINGS</span>
                <h3 className="fw-extrabold text-dark mb-0">{bookings.length}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------------- */}
      {/* SECTION 3: PG Listings Table & Inquiries Overview                      */}
      {/* ---------------------------------------------------------------------- */}
      <div className="row g-4">
        {/* PG Property Moderation Table */}
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">PG Property Moderation Queue</h5>
            <Link to="/admin/pgs" className="text-primary text-decoration-none fw-semibold small d-flex align-items-center gap-1">
              Manage All Listings <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
            {pgs.length === 0 ? (
              <div className="p-4">
                <EmptyState
                  iconType="search"
                  title="No Pending PG Moderation Queue"
                  description="All property listings have been reviewed or no listings exist."
                />
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th className="p-3">Property</th>
                      <th className="p-3">Location</th>
                      <th className="p-3">Rent</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pgs.map((pg) => (
                      <tr key={pg.id}>
                        <td className="p-3 fw-bold text-dark">{pg.name}</td>
                        <td className="p-3 text-muted small">{pg.city}</td>
                        <td className="p-3 text-success fw-bold">₹{pg.price.toLocaleString()}</td>
                        <td className="p-3">
                          <span className="badge bg-success-subtle text-success border border-success rounded-pill px-3 py-1">
                            <FaCheckCircle className="me-1" /> Approved
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* User Inquiries Feed */}
        <div className="col-lg-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">Recent Support Inquiries</h5>
            <Link to="/admin/messages" className="text-primary text-decoration-none fw-semibold small">
              View All
            </Link>
          </div>

          <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 text-center text-muted small">
            No pending support inquiries. System running smoothly.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
