import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import apiClient from '../../api/client';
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
  const { pgs, bookings } = usePG();
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, msgsRes] = await Promise.all([
          apiClient.get('/users'),
          apiClient.get('/contact')
        ]);
        setUsers(usersRes.data);
        setMessages(msgsRes.data);
      } catch (error) {
        console.error("Failed to fetch admin data", error);
      }
    };
    fetchData();
  }, []);

  const totalTenantsCount = users.filter((user) => user.role === 'USER').length;
  const totalOwnersCount = users.filter((user) => user.role === 'OWNER').length;
  const pendingModerationPGs = pgs.filter((p) => p.approvalStatus === 'PENDING');

  return (
    <div className="admin-dashboard-overview">
      <div className="row g-3 mb-4">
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

      <div className="row g-4">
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
                    {pgs.slice(0, 6).map((pg) => (
                      <tr key={pg.id}>
                        <td className="p-3 fw-bold">
                          <Link to={`/pg/${pg.id}`} className="text-dark text-decoration-none hover-primary" title={pg.name}>
                            {pg.name}
                          </Link>
                        </td>
                        <td className="p-3 text-muted small">{pg.city}</td>
                        <td className="p-3 text-success fw-bold">₹{pg.price?.toLocaleString()}</td>
                        <td className="p-3">
                          <span className={`badge rounded-pill px-3 py-1 ${
                            pg.approvalStatus === 'APPROVED' ? 'bg-success-subtle text-success border border-success' :
                            pg.approvalStatus === 'REJECTED' ? 'bg-danger-subtle text-danger border border-danger' :
                            'bg-warning-subtle text-warning border border-warning'
                          }`}>
                            {pg.approvalStatus || 'APPROVED'}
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

        <div className="col-lg-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0">Recent Support Inquiries</h5>
            <Link to="/admin/messages" className="text-primary text-decoration-none fw-semibold small">
              View All ({messages.length})
            </Link>
          </div>

          <div className="card custom-card border-0 p-3 bg-white shadow-sm rounded-4">
            {messages.length === 0 ? (
              <div className="text-center text-muted small py-4">
                No support inquiries received yet.
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {messages.slice(0, 4).map((msg) => (
                  <Link
                    key={msg.id}
                    to="/admin/messages"
                    className="list-group-item list-group-item-action px-2 py-3 border-bottom text-decoration-none"
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="fw-bold text-dark small">{msg.name}</span>
                      <span className={`badge extra-small rounded-pill ${
                        msg.status === 'Unread' ? 'bg-danger' : msg.status === 'Responded' ? 'bg-success' : 'bg-secondary'
                      }`}>
                        {msg.status || 'Unread'}
                      </span>
                    </div>
                    <div className="text-primary extra-small fw-semibold text-truncate">{msg.subject || 'Inquiry'}</div>
                    <p className="text-muted extra-small text-truncate mb-0">{msg.message}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
