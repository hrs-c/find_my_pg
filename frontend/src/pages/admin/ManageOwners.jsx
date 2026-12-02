import React, { useState, useEffect } from 'react';
import { FaUserTie, FaBuilding, FaCheckCircle, FaExclamationTriangle, FaTrash, FaSearch } from 'react-icons/fa';
import apiClient from '../../api/client';
import EmptyState from '../../components/EmptyState';
import { usePG } from '../../context/PGContext';

const ManageOwners = () => {
  const [owners, setOwners] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { pgs } = usePG();

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await apiClient.get('/users');
        setOwners(response.data.filter(u => u.role === 'OWNER'));
      } catch (error) {
        console.error("Failed to fetch owners", error);
      }
    };
    fetchOwners();
  }, []);

  const toggleOwnerVerification = async (id) => {
    const owner = owners.find(o => o.id === id);
    if (!owner) return;
    try {
      const newStatus = owner.status === 'Verified' ? 'Unverified' : 'Verified';
      await apiClient.put(`/users/${id}`, { ...owner, status: newStatus });
      setOwners((prevOwners) =>
        prevOwners.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const deleteOwner = async (id) => {
    if (window.confirm('Delete this PG owner account? All associated PG listings will be suspended.')) {
      try {
        await apiClient.delete(`/users/${id}`);
        setOwners((prevOwners) => prevOwners.filter((owner) => owner.id !== id));
      } catch (error) {
        console.error("Failed to delete owner", error);
      }
    }
  };

  const filteredOwners = owners.filter(
    (owner) =>
      owner.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      owner.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-manage-owners-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">PG Owner Partner Directory</h4>
          <p className="text-muted small mb-0">Verify property owner identities, audit property portfolios, and grant verified status.</p>
        </div>

        <div className="position-relative" style={{ minWidth: '260px' }}>
          <input
            type="text"
            className="form-control rounded-pill ps-5 bg-white shadow-sm"
            placeholder="Search owners by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
        </div>
      </div>

      {filteredOwners.length === 0 ? (
        <EmptyState
          iconType="search"
          title="No Registered Owners Found"
          description="There are currently no property owner partner accounts matching your search parameters."
        />
      ) : (
        <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="p-3">Owner Partner</th>
                  <th className="p-3">Contact Email</th>
                  <th className="p-3">Phone Number</th>
                  <th className="p-3">Listed Properties</th>
                  <th className="p-3">Verification Status</th>
                  <th className="p-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOwners.map((owner) => (
                  <tr key={owner.id}>
                    <td className="p-3 fw-bold text-dark">
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={owner.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                          alt={owner.name}
                          className="rounded-circle"
                          width="36"
                          height="36"
                        />
                        <span>{owner.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-muted">{owner.email}</td>
                    <td className="p-3 text-muted">{owner.phone}</td>
                    <td className="p-3 fw-bold text-primary">
                      <FaBuilding className="me-1" /> {pgs.filter(p => String(p.owner?.id) === String(owner.id) || p.owner?.email === owner.email).length} PGs
                    </td>
                    <td className="p-3">
                      <span
                        className={`badge rounded-pill px-3 py-1 ${
                          owner.status === 'Verified'
                            ? 'bg-success-subtle text-success border border-success'
                            : 'bg-warning-subtle text-warning border border-warning'
                        }`}
                      >
                        {owner.status === 'Verified' ? (
                          <FaCheckCircle className="me-1" />
                        ) : (
                          <FaExclamationTriangle className="me-1" />
                        )}
                        {owner.status || 'Pending'}
                      </span>
                    </td>
                    <td className="p-3 text-end">
                      <div className="btn-group">
                        <button
                          onClick={() => toggleOwnerVerification(owner.id)}
                          className={`btn btn-sm ${
                            owner.status === 'Verified' ? 'btn-outline-warning' : 'btn-outline-success'
                          }`}
                        >
                          {owner.status === 'Verified' ? 'Revoke KYC' : 'Approve KYC'}
                        </button>
                        <button onClick={() => deleteOwner(owner.id)} className="btn btn-sm btn-outline-danger" title="Delete Owner Account">
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOwners;
