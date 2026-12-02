import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaCheckCircle, FaBed } from 'react-icons/fa';
import { usePG } from '../context/PGContext';
import RatingComponent from './RatingComponent';

const PGCard = ({ pg }) => {
  const { wishlist, toggleWishlist } = usePG();

  const isWishlisted = wishlist.map(String).includes(String(pg.id));

  const getGenderBadgeClass = (gender) => {
    switch (gender) {
      case 'Boys': return 'badge-gender-boys';
      case 'Girls': return 'badge-gender-girls';
      default: return 'badge-gender-unisex';
    }
  };

  return (
    <div className="card custom-card border-0 h-100 overflow-hidden d-flex flex-column">
      {/* Image Banner */}
      <div className="position-relative" style={{ height: '210px', overflow: 'hidden' }}>
        <img
          src={pg.images?.[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'}
          alt={pg.name}
          className="w-100 h-100 object-fit-cover transition-scale"
        />

        {/* Badges on Image Overlay */}
        <div className="position-absolute top-0 start-0 p-3 d-flex gap-2 flex-wrap">
          <span className={`badge ${getGenderBadgeClass(pg.gender)} shadow-sm`}>
            {pg.gender} PG
          </span>
          {pg.isVerified && (
            <span className="badge badge-verified shadow-sm d-flex align-items-center gap-1 bg-white text-success">
              <FaCheckCircle size={12} /> Verified
            </span>
          )}
        </div>

        {/* Quick Action Button (Wishlist) */}
        <div className="position-absolute top-0 end-0 p-3 d-flex gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(pg.id);
            }}
            className={`btn btn-sm rounded-circle shadow-sm border-0 ${
              isWishlisted ? 'btn-danger' : 'btn-light text-danger bg-white'
            }`}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            style={{ width: '36px', height: '36px', padding: 0 }}
          >
            {isWishlisted ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
          </button>
        </div>

        {/* Available Beds Banner */}
        <div className="position-absolute bottom-0 start-0 p-2 w-100 text-white bg-dark bg-opacity-75 small d-flex justify-content-between align-items-center">
          <span><FaBed className="me-1" /> {pg.availableBeds || 4} Beds Available</span>
          <span className="text-warning fw-bold">{pg.area}, {pg.city}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="card-body p-3 d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="fw-bold mb-0 text-dark text-truncate" title={pg.name || 'PG Accommodation'}>
            <Link to={`/pg/${pg.id}`} className="text-dark text-decoration-none hover-primary">
              {pg.name || 'PG Accommodation'}
            </Link>
          </h5>
        </div>

        <p className="text-muted small mb-2 d-flex align-items-center gap-1 text-truncate">
          <FaMapMarkerAlt className="text-primary flex-shrink-0" />
          <span>{pg.address || `${pg.area}, ${pg.city}`}</span>
        </p>

        {/* Rating Component */}
        <div className="mb-3">
          <RatingComponent value={pg.rating} reviewsCount={pg.reviewsCount} showText={true} size="sm" />
        </div>

        {/* Amenities Pills */}
        <div className="d-flex gap-1 flex-wrap mb-3">
          {pg.amenities?.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="badge bg-light text-secondary border fw-normal extra-small">
              {amenity}
            </span>
          ))}
          {pg.amenities?.length > 3 && (
            <span className="badge bg-light text-secondary border fw-normal extra-small">
              +{pg.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Price & Action Button Footer */}
        <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
          <div>
            <span className="fs-4 fw-extrabold text-primary">₹{(pg.price || 0).toLocaleString()}</span>
            <span className="text-muted extra-small"> / month</span>
          </div>

          <Link to={`/pg/${pg.id}`} className="btn btn-primary gradient-btn btn-sm px-3 rounded-pill">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PGCard;
