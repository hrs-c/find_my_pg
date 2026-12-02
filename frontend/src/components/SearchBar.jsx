// Search Bar Component - Main Hero & Top Page Filter bar

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaUserFriends, FaBed } from 'react-icons/fa';
import { CITIES, GENDER_TYPES, ROOM_TYPES } from '../constants';

const SearchBar = ({ onSearch, initialLocation = '', initialGender = '', initialRoomType = '', initialQuery = '' }) => {
  const navigate = useNavigate();
  const [city, setCity] = useState(initialLocation);
  const [gender, setGender] = useState(initialGender);
  const [roomType, setRoomType] = useState(initialRoomType);
  const [query, setQuery] = useState(initialQuery);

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
        {/* Search Query / PG Name */}
        <div className="col-lg-3 col-md-6">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaSearch className="text-primary me-1" /> PG NAME
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="form-control border-0 bg-light py-2 shadow-none fw-semibold"
            placeholder="Search by name..."
          />
        </div>

        {/* Search Query or Area */}
        <div className="col-lg-2 col-md-6">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaMapMarkerAlt className="text-primary me-1" /> LOCATION
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="form-select border-0 bg-light py-2 shadow-none fw-semibold"
          >
            <option value="">All Cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Gender Filter */}
        <div className="col-lg-2 col-md-4">
          <label className="form-label text-muted extra-small fw-bold mb-1">
            <FaUserFriends className="text-primary me-1" /> GENDER
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="form-select border-0 bg-light py-2 shadow-none fw-semibold"
          >
            <option value="">All Genders</option>
            <option value={GENDER_TYPES.BOYS}>Boys</option>
            <option value={GENDER_TYPES.GIRLS}>Girls</option>
            <option value={GENDER_TYPES.UNISEX}>Unisex</option>
          </select>
        </div>

        {/* Room Sharing Type */}
        <div className="col-lg-3 col-md-4">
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
        <div className="col-lg-2 col-md-4">
          <label className="form-label d-none d-lg-block opacity-0 mb-1">Search</label>
          <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 d-flex align-items-center justify-content-center gap-2">
            <FaSearch />
            <span>Search</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
