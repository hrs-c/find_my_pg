// Manage PG Properties Page Component

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/Modal';
import { FaEdit, FaTrash, FaPlus, FaEye, FaBed, FaCheckCircle } from 'react-icons/fa';

const ManagePG = () => {
  const { pgs, updatePG, deletePG } = usePG();
  const { currentUser } = useAuth();
  const ownerPGs = pgs.filter((p) => String(p.owner?.id) === String(currentUser?.id) || p.owner?.email === currentUser?.email);

  // Edit Modal State
  const [editingPg, setEditingPg] = useState(null);
  const [roomTypes, setRoomTypes] = useState([]);

  const openEditModal = (pg) => {
    setEditingPg(pg);
    setRoomTypes(pg.roomTypes || []);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (editingPg) {
      updatePG(editingPg.id, {
        roomTypes,
        price: roomTypes.length > 0 ? Math.min(...roomTypes.map((r) => r.price)) : editingPg.price,
        availableBeds: roomTypes.reduce((acc, curr) => acc + Number(curr.available), 0)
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
                      <Link to={`/pg/${pg.id}`}>
                        <img src={pg.images?.[0]} alt={pg.name} className="rounded-3 object-fit-cover" style={{ width: '60px', height: '50px' }} />
                      </Link>
                      <div>
                        <h6 className="fw-bold mb-0">
                          <Link to={`/pg/${pg.id}`} className="text-dark text-decoration-none hover-primary" title={pg.name}>
                            {pg.name}
                          </Link>
                        </h6>
                        {pg.approvalStatus === 'APPROVED' && <span className="badge bg-success-subtle text-success extra-small"><FaCheckCircle className="me-1" /> Approved</span>}
                        {pg.approvalStatus === 'PENDING' && <span className="badge bg-warning-subtle text-warning extra-small">Pending Review</span>}
                        {pg.approvalStatus === 'REJECTED' && <span className="badge bg-danger-subtle text-danger extra-small">Rejected</span>}

                        {pg.approvalStatus === 'REJECTED' && pg.adminNote && (
                          <div className="text-danger extra-small mt-1 fst-italic">
                            <strong>Note:</strong> {pg.adminNote}
                          </div>
                        )}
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
            <div className="mb-4">
              <label className="form-label fw-semibold text-dark small">Edit Bed Sharing Options</label>
              {roomTypes.length > 0 ? (
                roomTypes.map((rt, index) => (
                  <div key={index} className="row g-2 mb-2 align-items-center">
                    <div className="col-4">
                      <input type="text" className="form-control bg-light fw-bold small" value={rt.type} readOnly />
                    </div>
                    <div className="col-4">
                      <input
                        type="number"
                        className="form-control"
                        value={rt.price}
                        placeholder="Monthly Rent"
                        onChange={(e) => {
                          const newRT = [...roomTypes];
                          newRT[index].price = Number(e.target.value);
                          setRoomTypes(newRT);
                        }}
                        required
                      />
                    </div>
                    <div className="col-4">
                      <input
                        type="number"
                        className="form-control"
                        value={rt.available}
                        placeholder="Available Beds"
                        onChange={(e) => {
                          const newRT = [...roomTypes];
                          newRT[index].available = Number(e.target.value);
                          setRoomTypes(newRT);
                        }}
                        required
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted small">No bed sharing options were defined when this property was created.</p>
              )}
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
