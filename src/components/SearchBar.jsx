// Search Bar Component - Main Hero & Top Page Filter bar

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaUserFriends, FaBed } from 'react-icons/fa';
import { CITIES, GENDER_TYPES, ROOM_TYPES } from '../constants';

const SearchBar = ({ onSearch, initialLocation = '', initialGender = '', initialRoomType = '' }) => {
  const navigate = useNavigate();
  const [city, setCity] = useState(initialLocation);
  const [gender, setGender] = useState(initialGender);
  const [roomType, setRoomType] = useState(initialRoomType);
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('location', city);
    if (gender) params.set('gender', gender);
    if (roomType) params.set('roomType', roomType);
    if (query) params.set('q', query);

    if (onSearch) {
      onSearch({ city, gender, roomType, query });
    } else {
      navigate(`/search?${params.toString()}`);
    }
  };

  return (
    <form onSubmit={handleSearchSubmit} className="bg-white p-3 p-md-4 rounded-4 shadow-lg border">
      <div className="row g-3 align-items-center">
        {/* Search Query or Area */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaMapMarkerAlt className="text-primary me-1" /> LOCATION / CITY
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="form-select border-0 bg-light py-2 shadow-none fw-semibold"
          >
            <option value="">Select City / Area</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Gender Filter */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaUserFriends className="text-primary me-1" /> GENDER PREFERENCE
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="form-select border-0 bg-light py-2 shadow-none fw-semibold"
          >
            <option value="">All Genders</option>
            <option value={GENDER_TYPES.BOYS}>Boys PG</option>
            <option value={GENDER_TYPES.GIRLS}>Girls PG</option>
            <option value={GENDER_TYPES.UNISEX}>Unisex / Co-Living</option>
          </select>
        </div>

        {/* Room Sharing Type */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaBed className="text-primary me-1" /> ROOM TYPE
          </label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className="form-select border-0 bg-light py-2 shadow-none fw-semibold"
          >
            <option value="">All Room Types</option>
            {Object.values(ROOM_TYPES).map((rt) => (
              <option key={rt} value={rt}>{rt}</option>
            ))}
          </select>
        </div>

        {/* Search Action Button */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label d-none d-lg-block opacity-0 mb-1">Search</label>
          <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 d-flex align-items-center justify-content-center gap-2">
            <FaSearch />
            <span>Search PGs</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
