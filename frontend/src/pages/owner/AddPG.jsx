// Add New PG Page Component

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import { useAuth } from '../../context/AuthContext';
import { CITIES, GENDER_TYPES, AMENITIES_LIST, ROOM_TYPES } from '../../constants';
import { FaBuilding, FaPlus, FaCamera, FaVideo, FaTrash, FaCheckCircle, FaIdCard, FaFileAlt, FaLock } from 'react-icons/fa';

const AddPG = () => {
  const navigate = useNavigate();
  const { addPG } = usePG();
  const { currentUser } = useAuth();
  const [submitError, setSubmitError] = useState('');

  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [city, setCity] = useState(CITIES[0]);
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState(GENDER_TYPES.BOYS);
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState([
    'Free High-Speed Wi-Fi',
    '3 Times Delicious Food',
    'Daily Room Cleaning'
  ]);

  // Owner Verification Documents (Admin Audit Only)
  const [ownerPhoto, setOwnerPhoto] = useState('');
  const [licensePhoto, setLicensePhoto] = useState('');

  // Images uploaded state
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'
  ]);

  // Room Sharing options
  const [roomTypes, setRoomTypes] = useState([
    { type: ROOM_TYPES.DOUBLE, price: 8500, available: 3 }
  ]);

  const handleRoomTypeToggle = (type) => {
    if (roomTypes.find((r) => r.type === type)) {
      setRoomTypes(roomTypes.filter((r) => r.type !== type));
    } else {
      setRoomTypes([...roomTypes, { type, price: 8500, available: 1 }]);
    }
  };

  const updateRoomType = (type, field, value) => {
    setRoomTypes(roomTypes.map((r) => (r.type === type ? { ...r, [field]: Number(value) } : r)));
  };

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImageUrls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newImageUrls]);
  };

  const handleOwnerPhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setOwnerPhoto(URL.createObjectURL(file));
    }
  };

  const handleLicensePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setLicensePhoto(URL.createObjectURL(file));
    }
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    try {
      const newPg = await addPG({
        name,
        tagline,
        city,
        area,
        address,
        gender,
        price: roomTypes.length > 0 ? Math.min(...roomTypes.map((r) => r.price)) : 8500,
        deposit: roomTypes.length > 0 ? Math.min(...roomTypes.map((r) => r.price)) : 8500,
        description,
        amenities: selectedAmenities,
        images,
        videoUrl,
        roomTypes,
        availableBeds: roomTypes.reduce((acc, curr) => acc + Number(curr.available), 0),
        owner: {
          id: currentUser?.id || 'owner-1',
          name: currentUser?.name || 'Rajesh Patel',
          phone: currentUser?.phone || '+91 98250 12345',
          email: currentUser?.email || 'rajesh.patel@findmypg.com',
          avatar: currentUser?.avatar || ownerPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          ownerPhoto: ownerPhoto || currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          licensePhoto: licensePhoto || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80'
        }
      });

      if (newPg) {
        alert('New PG Property Created & Published Successfully!');
        navigate('/owner/manage-pg');
      } else {
        setSubmitError('Failed to create PG. Please check your connection and try again.');
      }
    } catch (err) {
      console.error('AddPG submit error', err);
      setSubmitError(err?.response?.data?.message || 'Failed to create PG. Please try again.');
    }
  };

  return (
    <div className="add-pg-page">
      <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 mb-4">
        <h4 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
          <FaBuilding className="text-success" /> Add New PG Property
        </h4>

        {submitError && (
          <div className="alert alert-danger p-3 rounded-4 mb-4">
            {submitError}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* Property Basic Information */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2">1. Basic Property Information</h6>
          <div className="row g-3 mb-4">
            <div className="col-md-8">
              <label className="form-label fw-semibold text-dark small">PG Property Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control bg-light"
                placeholder="e.g. Stanza Living Yokohama House"
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold text-dark small">Gender Category</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="form-select bg-light"
              >
                <option value={GENDER_TYPES.BOYS}>Boys PG</option>
                <option value={GENDER_TYPES.GIRLS}>Girls PG</option>
                <option value={GENDER_TYPES.UNISEX}>Unisex / Co-Living</option>
              </select>
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold text-dark small">Tagline / Short Summary</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="form-control bg-light"
                placeholder="e.g. Modern Co-Living space for Students & Professionals"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">City Hub</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="form-select bg-light"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Area / Locality</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="form-control bg-light"
                placeholder="e.g. Koramangala 5th Block"
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold text-dark small">Complete Postal Address</label>
              <textarea
                rows="2"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="form-control bg-light"
                placeholder="Full address with landmark & pincode"
                required
              ></textarea>
            </div>
          </div>

          {/* Pricing & Room Sharing Options */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2">2. Rent Pricing & Security Deposit</h6>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label className="form-label fw-semibold text-dark small">Bed Sharing Options</label>
              {Object.values(ROOM_TYPES).map((type) => (
                <div key={type} className="mb-3 border p-3 rounded-3 bg-white">
                  <div className="form-check mb-2">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`rt-${type}`}
                      checked={!!roomTypes.find((r) => r.type === type)}
                      onChange={() => handleRoomTypeToggle(type)}
                    />
                    <label className="form-check-label fw-bold text-dark" htmlFor={`rt-${type}`}>
                      {type}
                    </label>
                  </div>
                  {roomTypes.find((r) => r.type === type) && (
                    <div className="row g-2 mt-1">
                      <div className="col-md-6">
                        <label className="small text-muted fw-semibold">Monthly Rent (₹)</label>
                        <input
                          type="number"
                          className="form-control"
                          value={roomTypes.find((r) => r.type === type).price}
                          onChange={(e) => updateRoomType(type, 'price', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="small text-muted fw-semibold">Available Beds</label>
                        <input
                          type="number"
                          className="form-control"
                          value={roomTypes.find((r) => r.type === type).available}
                          onChange={(e) => updateRoomType(type, 'available', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Amenities & Photos */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2">3. Amenities & Media Uploads</h6>
          <div className="mb-4">
            <label className="form-label fw-semibold text-dark small d-block">Select Available Amenities</label>
            <div className="row g-2">
              {AMENITIES_LIST.map((amenity) => (
                <div key={amenity} className="col-md-4 col-6">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`add-am-${amenity}`}
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() => handleAmenityToggle(amenity)}
                    />
                    <label className="form-check-label extra-small text-dark" htmlFor={`add-am-${amenity}`}>
                      {amenity}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Multiple Image Upload Preview */}
          <div className="mb-4">
            <label className="form-label fw-semibold text-dark small d-block">Property Photos (Upload Multiple)</label>
            <div className="d-flex gap-3 flex-wrap align-items-center">
              {images.map((img, idx) => (
                <div key={idx} className="position-relative" style={{ width: '100px', height: '80px' }}>
                  <img src={img} alt={`Upload ${idx}`} className="w-100 h-100 object-fit-cover rounded-3 border" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 m-1 p-1"
                    style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    ×
                  </button>
                </div>
              ))}
              <label className="border border-dashed rounded-3 p-3 text-center cursor-pointer hover-bg-light" style={{ minWidth: '100px', height: '80px' }}>
                <FaCamera className="text-primary mb-1" />
                <span className="extra-small text-muted d-block">+ Add Photo</span>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="d-none" />
              </label>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="mb-4">
            <label className="form-label fw-semibold text-dark small">Full Property Description</label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-control bg-light"
              placeholder="Describe room furnishings, food menu schedule, cleaning timings, and house rules..."
              required
            ></textarea>
          </div>

          {/* Owner Verification Documents (Admin Only) */}
          <h6 className="fw-bold text-dark mb-3 border-bottom pb-2 d-flex align-items-center justify-content-between flex-wrap gap-2">
            <span>4. Owner Identity & Business License Verification</span>
            <span className="badge bg-warning text-dark extra-small rounded-pill d-inline-flex align-items-center gap-1">
              <FaLock size={10} /> Confidential: Admin Audit Only
            </span>
          </h6>
          <div className="alert alert-info py-2 px-3 small rounded-3 mb-3 border-0 bg-info-subtle text-info-emphasis">
            <strong>Note:</strong> Uploaded owner photo and PG license photo will only be shown on the <strong>Admin Control Center</strong> for identity verification. They will <u>NOT</u> be shown to public website visitors or tenants.
          </div>
          <div className="row g-3 mb-4">
            {/* Owner Photo */}
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">Owner Photo / Self Photo</label>
              <div className="d-flex align-items-center gap-3 bg-light p-3 rounded-3 border">
                {ownerPhoto ? (
                  <img src={ownerPhoto} alt="Owner Preview" className="rounded-3 border object-fit-cover" style={{ width: '70px', height: '70px' }} />
                ) : (
                  <div className="bg-white border rounded-3 d-flex align-items-center justify-content-center text-muted" style={{ width: '70px', height: '70px' }}>
                    <FaIdCard size={28} className="text-secondary" />
                  </div>
                )}
                <div className="flex-grow-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleOwnerPhotoChange}
                    className="form-control form-control-sm mb-1"
                  />
                  <span className="extra-small text-muted d-block">Upload your passport photo or ID selfie</span>
                </div>
              </div>
            </div>

            {/* License Photo */}
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark small">PG Business License Photo</label>
              <div className="d-flex align-items-center gap-3 bg-light p-3 rounded-3 border">
                {licensePhoto ? (
                  <img src={licensePhoto} alt="License Preview" className="rounded-3 border object-fit-cover" style={{ width: '70px', height: '70px' }} />
                ) : (
                  <div className="bg-white border rounded-3 d-flex align-items-center justify-content-center text-muted" style={{ width: '70px', height: '70px' }}>
                    <FaFileAlt size={28} className="text-secondary" />
                  </div>
                )}
                <div className="flex-grow-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLicensePhotoChange}
                    className="form-control form-control-sm mb-1"
                  />
                  <span className="extra-small text-muted d-block">Upload municipal PG license / registration photo</span>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-success rounded-pill px-5 py-2 fw-bold btn-lg">
            Publish PG Property Listing
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPG;
