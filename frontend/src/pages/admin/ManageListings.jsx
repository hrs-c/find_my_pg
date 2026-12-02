import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import Modal from '../../components/Modal';
import { FaBuilding, FaCheckCircle, FaTimesCircle, FaStar, FaTrash, FaShieldAlt, FaIdCard, FaFileAlt, FaEye, FaLock } from 'react-icons/fa';

const ManageListings = () => {
  const { pgs, updatePG, deletePG, updatePGStatus } = usePG();
  const [selectedDocsPG, setSelectedDocsPG] = useState(null);

  const handleApprove = (pgId) => {
    updatePGStatus(pgId, 'APPROVED');
  };

  const handleReject = (pgId) => {
    const note = window.prompt("Enter reason for rejection (this will be sent to the owner):");
    if (note !== null) {
      updatePGStatus(pgId, 'REJECTED', note);
    }
  };

  const handleRemoveFake = (pgId) => {
    if (window.confirm('Are you sure you want to flag and delete this fake PG listing?')) {
      deletePG(pgId);
    }
  };

  return (
    <div className="admin-manage-listings-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">Approve & Moderate PG Listings</h4>
          <p className="text-muted small mb-0">Verify owner identity, inspect PG license photos, and moderate listings.</p>
        </div>
      </div>

      <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="p-3">PG Property</th>
                <th className="p-3">Owner</th>
                <th className="p-3">Location</th>
                <th className="p-3">Monthly Rent</th>
                <th className="p-3">Verification Docs (Admin Only)</th>
                <th className="p-3">Approval Status</th>
                <th className="p-3 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pgs.map((pg) => (
                <tr key={pg.id}>
                  <td className="p-3">
                    <div className="d-flex align-items-center gap-3">
                      <Link to={`/pg/${pg.id}`}>
                        <img src={pg.images?.[0]} alt={pg.name} className="rounded-3 object-fit-cover" style={{ width: '60px', height: '50px' }} />
                      </Link>
                      <div>
                        <h6 className="fw-bold mb-0">
                          <Link to={`/pg/${pg.id}`} className="text-dark text-decoration-none hover-primary" title={pg.name}>
                            {pg.name}
                          </Link>
                        </h6>
                        <span className="badge bg-primary-subtle text-primary extra-small">{pg.gender} PG</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-dark small fw-semibold">{pg.owner?.name || 'Rajesh Sharma'}</td>
                  <td className="p-3 text-muted small">{pg.area}, {pg.city}</td>
                  <td className="p-3 fw-bold text-success">₹{pg.price?.toLocaleString()}</td>
                  <td className="p-3">
                    <button
                      onClick={() => setSelectedDocsPG(pg)}
                      className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      <FaEye size={12} /> View & Verify Docs
                    </button>
                  </td>
                  <td className="p-3">
                    {pg.approvalStatus === 'APPROVED' && (
                      <span className="badge bg-success-subtle text-success border border-success rounded-pill px-3 py-1 fw-bold">
                        <FaCheckCircle className="me-1" /> Approved
                      </span>
                    )}
                    {pg.approvalStatus === 'PENDING' && (
                      <span className="badge bg-warning-subtle text-warning border border-warning rounded-pill px-3 py-1 fw-bold">
                        Pending
                      </span>
                    )}
                    {pg.approvalStatus === 'REJECTED' && (
                      <span className="badge bg-danger-subtle text-danger border border-danger rounded-pill px-3 py-1 fw-bold">
                        <FaTimesCircle className="me-1" /> Rejected
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-end">
                    {pg.approvalStatus !== 'APPROVED' && (
                      <button
                        onClick={() => handleApprove(pg.id)}
                        className="btn btn-outline-success btn-sm rounded-circle p-2 me-1"
                        title="Approve Listing"
                      >
                        <FaCheckCircle size={12} />
                      </button>
                    )}
                    {pg.approvalStatus !== 'REJECTED' && (
                      <button
                        onClick={() => handleReject(pg.id)}
                        className="btn btn-outline-warning btn-sm rounded-circle p-2 me-1"
                        title="Reject Listing"
                      >
                        <FaTimesCircle size={12} />
                      </button>
                    )}
                    <button
                      onClick={() => handleRemoveFake(pg.id)}
                      className="btn btn-outline-danger btn-sm rounded-circle p-2"
                      title="Remove Fake Listing"
                    >
                      <FaTrash size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Owner Verification Audit Modal */}
      {selectedDocsPG && (
        <Modal
          isOpen={!!selectedDocsPG}
          onClose={() => setSelectedDocsPG(null)}
          title="Owner Verification Documents Audit"
        >
          <div className="p-1">
            <div className="alert alert-warning py-2 px-3 small rounded-3 mb-3 d-flex align-items-center gap-2">
              <FaLock className="text-dark" />
              <span><strong>Admin Confidential:</strong> These verification photos are only visible to System Administrators.</span>
            </div>

            <div className="bg-light p-3 rounded-4 mb-4 border">
              <h6 className="fw-bold mb-1">
                <Link to={`/pg/${selectedDocsPG.id}`} className="text-dark text-decoration-none hover-primary" title={selectedDocsPG.name}>
                  {selectedDocsPG.name}
                </Link>
              </h6>
              <span className="text-muted extra-small d-block mb-2">{selectedDocsPG.area}, {selectedDocsPG.city}</span>
              <div className="d-flex align-items-center gap-3">
                <img
                  src={selectedDocsPG.owner?.avatar || selectedDocsPG.owner?.ownerPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt="Owner Avatar"
                  className="rounded-circle border"
                  width="44"
                  height="44"
                />
                <div>
                  <div className="fw-bold text-dark small">{selectedDocsPG.owner?.name || 'Property Owner'}</div>
                  <div className="text-muted extra-small">{selectedDocsPG.owner?.email || 'N/A'} | {selectedDocsPG.owner?.phone || 'N/A'}</div>
                </div>
              </div>
            </div>

            <div className="row g-3 mb-4">
              {/* Owner Self Photo */}
              <div className="col-6">
                <div className="border rounded-4 p-3 bg-white text-center h-100">
                  <span className="badge bg-primary-subtle text-primary extra-small rounded-pill mb-2 d-inline-block">
                    <FaIdCard className="me-1" /> Owner Self Photo
                  </span>
                  <div className="ratio ratio-4x3 mb-2 rounded-3 overflow-hidden border">
                    <img
                      src={selectedDocsPG.owner?.ownerPhoto || selectedDocsPG.owner?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                      alt="Owner Self Photo"
                      className="object-fit-cover w-100 h-100"
                    />
                  </div>
                  <span className="extra-small text-muted d-block">Submitted Owner Photo</span>
                </div>
              </div>

              {/* PG Business License Photo */}
              <div className="col-6">
                <div className="border rounded-4 p-3 bg-white text-center h-100">
                  <span className="badge bg-success-subtle text-success extra-small rounded-pill mb-2 d-inline-block">
                    <FaFileAlt className="me-1" /> PG License / Govt ID Photo
                  </span>
                  <div className="ratio ratio-4x3 mb-2 rounded-3 overflow-hidden border">
                    <img
                      src={selectedDocsPG.owner?.licensePhoto || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80'}
                      alt="PG License Photo"
                      className="object-fit-cover w-100 h-100"
                    />
                  </div>
                  <span className="extra-small text-muted d-block">Submitted License Proof</span>
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                onClick={() => {
                  handleApprove(selectedDocsPG.id);
                  setSelectedDocsPG((prev) => prev ? { ...prev, approvalStatus: 'APPROVED' } : null);
                }}
                className="btn w-50 rounded-pill py-2 fw-bold btn-success"
                disabled={selectedDocsPG.approvalStatus === 'APPROVED'}
              >
                Approve Listing
              </button>
              <button
                onClick={() => {
                  handleReject(selectedDocsPG.id);
                  setSelectedDocsPG(null);
                }}
                className="btn w-50 rounded-pill py-2 fw-bold btn-outline-danger"
              >
                Reject Listing
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ManageListings;
