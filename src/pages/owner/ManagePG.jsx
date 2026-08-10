// Manage PG Properties Page Component

import React, { useState } from 'react';
import { usePG } from '../../context/PGContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import { FaEdit, FaTrash, FaPlus, FaEye, FaBed, FaCheckCircle } from 'react-icons/fa';

const ManagePG = () => {
  const { pgs, updatePG, deletePG } = usePG();
  const { currentUser } = useAuth();
  const ownerPGs = pgs.filter((p) => p.owner?.id === currentUser?.id || p.owner?.email === currentUser?.email);

  // Edit Modal State
  const [editingPg, setEditingPg] = useState(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editBeds, setEditBeds] = useState(0);

  const openEditModal = (pg) => {
    setEditingPg(pg);
    setEditPrice(pg.price);
    setEditBeds(pg.availableBeds || 4);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (editingPg) {
      updatePG(editingPg.id, {
        price: Number(editPrice),
        availableBeds: Number(editBeds)
      });
      setEditingPg(null);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this PG property listing?')) {
      deletePG(id);
    }
  };

  return (
    <div className="manage-pg-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">Manage PG Property Listings</h4>
          <p className="text-muted small mb-0">Update room pricing, bed availability, and property details.</p>
        </div>
      </div>

      <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="p-3">Property</th>
                <th className="p-3">Category</th>
                <th className="p-3">Location</th>
                <th className="p-3">Monthly Rent</th>
                <th className="p-3">Beds Available</th>
                <th className="p-3">Rating</th>
                <th className="p-3 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ownerPGs.map((pg) => (
                <tr key={pg.id}>
                  <td className="p-3">
                    <div className="d-flex align-items-center gap-3">
                      <img src={pg.images?.[0]} alt={pg.name} className="rounded-3 object-fit-cover" style={{ width: '60px', height: '50px' }} />
                      <div>
                        <h6 className="fw-bold text-dark mb-0">{pg.name}</h6>
                        <span className="badge bg-success-subtle text-success extra-small">Verified</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-3"><span className="badge bg-primary-subtle text-primary">{pg.gender} PG</span></td>
                  <td className="p-3 text-muted small">{pg.area}, {pg.city}</td>
                  <td className="p-3 fw-bold text-success">₹{pg.price.toLocaleString()} / mo</td>
                  <td className="p-3"><span className="badge bg-light text-dark border"><FaBed className="me-1" /> {pg.availableBeds} Beds</span></td>
                  <td className="p-3 fw-bold text-warning">★ {pg.rating}</td>
                  <td className="p-3 text-end">
                    <button onClick={() => openEditModal(pg)} className="btn btn-outline-primary btn-sm rounded-circle p-2 me-1" title="Edit Rent & Beds">
                      <FaEdit size={14} />
                    </button>
                    <button onClick={() => handleDelete(pg.id)} className="btn btn-outline-danger btn-sm rounded-circle p-2" title="Delete Listing">
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit PG Rent Modal */}
      {editingPg && (
        <Modal isOpen={!!editingPg} onClose={() => setEditingPg(null)} title={`Edit Listing - ${editingPg.name}`}>
          <form onSubmit={handleSaveEdit}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Monthly Rent Amount (₹)</label>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="form-control bg-light fw-bold text-primary"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark small">Available Beds Count</label>
              <input
                type="number"
                value={editBeds}
                onChange={(e) => setEditBeds(e.target.value)}
                className="form-control bg-light"
                required
              />
            </div>

            <button type="submit" className="btn btn-success rounded-pill px-4 py-2 w-100 fw-bold">
              Save Listing Updates
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default ManagePG;
