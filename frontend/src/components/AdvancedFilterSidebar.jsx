// Advanced Filter Sidebar Component - Detailed filters for search page

import React, { useState } from 'react';
import { FaFilter, FaRedo, FaCheck } from 'react-icons/fa';
import { AMENITIES_LIST, GENDER_TYPES, ROOM_TYPES } from '../constants';

const AdvancedFilterSidebar = ({ filters, onFilterChange, onReset }) => {
  const [maxPrice, setMaxPrice] = useState(filters?.maxPrice || 20000);
  const [selectedGenders, setSelectedGenders] = useState(filters?.genders || []);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState(filters?.roomTypes || []);
  const [selectedAmenities, setSelectedAmenities] = useState(filters?.amenities || []);
  const [verifiedOnly, setVerifiedOnly] = useState(filters?.verifiedOnly || false);

  const handleGenderToggle = (gender) => {
    const updated = selectedGenders.includes(gender)
      ? selectedGenders.filter((g) => g !== gender)
      : [...selectedGenders, gender];
    setSelectedGenders(updated);
    notifyChange({ genders: updated });
  };

  const handleRoomTypeToggle = (type) => {
    const updated = selectedRoomTypes.includes(type)
      ? selectedRoomTypes.filter((t) => t !== type)
      : [...selectedRoomTypes, type];
    setSelectedRoomTypes(updated);
    notifyChange({ roomTypes: updated });
  };

  const handleAmenityToggle = (amenity) => {
    const updated = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(updated);
    notifyChange({ amenities: updated });
  };

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setMaxPrice(val);
    notifyChange({ maxPrice: val });
  };

  const notifyChange = (overrides = {}) => {
    if (onFilterChange) {
      onFilterChange({
        maxPrice: overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice,
        genders: overrides.genders !== undefined ? overrides.genders : selectedGenders,
        roomTypes: overrides.roomTypes !== undefined ? overrides.roomTypes : selectedRoomTypes,
        amenities: overrides.amenities !== undefined ? overrides.amenities : selectedAmenities,
        verifiedOnly: overrides.verifiedOnly !== undefined ? overrides.verifiedOnly : verifiedOnly
      });
    }
  };

  const handleResetAll = () => {
    setMaxPrice(20000);
    setSelectedGenders([]);
    setSelectedRoomTypes([]);
    setSelectedAmenities([]);
    setVerifiedOnly(false);
    if (onReset) onReset();
  };

  return (
    <div className="card custom-card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style={{ top: '90px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h5 className="fw-bold mb-0 text-dark d-flex align-items-center gap-2">
          <FaFilter className="text-primary" /> Filters
        </h5>
        <button onClick={handleResetAll} className="btn btn-sm btn-link text-decoration-none text-muted p-0">
          <FaRedo className="me-1" /> Reset
        </button>
      </div>

      {/* Price Range Slider */}
      <div className="mb-4">
        <label className="form-label fw-bold text-dark small d-flex justify-content-between">
          <span>Max Monthly Rent</span>
          <span className="text-primary">₹{maxPrice.toLocaleString()}</span>
        </label>
        <input
          type="range"
          className="form-range"
          min="5000"
          max="25000"
          step="500"
          value={maxPrice}
          onChange={handlePriceChange}
        />
        <div className="d-flex justify-content-between extra-small text-muted">
          <span>₹5,000</span>
          <span>₹25,000+</span>
        </div>
      </div>

      {/* Gender Selection */}
      <div className="mb-4">
        <h6 className="fw-bold text-dark small mb-2">Gender Preference</h6>
        {Object.values(GENDER_TYPES).map((g) => (
          <div key={g} className="form-check mb-2">
            <input
              type="checkbox"
              className="form-check-input"
              id={`gender-${g}`}
              checked={selectedGenders.includes(g)}
              onChange={() => handleGenderToggle(g)}
            />
            <label className="form-check-label small text-secondary" htmlFor={`gender-${g}`}>
              {g} PG
            </label>
          </div>
        ))}
      </div>

      {/* Room Sharing Type */}
      <div className="mb-4">
        <h6 className="fw-bold text-dark small mb-2">Room Sharing</h6>
        {Object.values(ROOM_TYPES).map((rt) => (
          <div key={rt} className="form-check mb-2">
            <input
              type="checkbox"
              className="form-check-input"
              id={`rt-${rt}`}
              checked={selectedRoomTypes.includes(rt)}
              onChange={() => handleRoomTypeToggle(rt)}
            />
            <label className="form-check-label small text-secondary" htmlFor={`rt-${rt}`}>
              {rt}
            </label>
          </div>
        ))}
      </div>

      {/* Verified Listings Only */}
      <div className="mb-4 form-check form-switch bg-light p-3 rounded-3">
        <input
          type="checkbox"
          className="form-check-input ms-0 me-2"
          id="verifiedSwitch"
          checked={verifiedOnly}
          onChange={(e) => {
            setVerifiedOnly(e.target.checked);
            notifyChange({ verifiedOnly: e.target.checked });
          }}
        />
        <label className="form-check-label fw-semibold text-success small" htmlFor="verifiedSwitch">
          Verified PGs Only
        </label>
      </div>

      {/* Popular Amenities */}
      <div className="mb-3">
        <h6 className="fw-bold text-dark small mb-2">Amenities</h6>
        <div className="d-flex flex-column gap-2" style={{ maxHeight: '220px', overflowY: 'auto' }}>
          {AMENITIES_LIST.map((amenity) => (
            <div key={amenity} className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id={`amenity-${amenity}`}
                checked={selectedAmenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
              />
              <label className="form-check-label extra-small text-secondary" htmlFor={`amenity-${amenity}`}>
                {amenity}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilterSidebar;
