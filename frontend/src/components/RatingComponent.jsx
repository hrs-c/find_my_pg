// Rating Component - Displays interactive or read-only star ratings

import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

/**
 * RatingComponent
 * @param {number} value - The numeric rating value (e.g. 4.5)
 * @param {number} maxStars - Total stars (default 5)
 * @param {boolean} readOnly - Whether user can click to change rating
 * @param {function} onChange - Callback function when user rates
 * @param {string} size - Size of stars ('sm', 'md', 'lg')
 */
const RatingComponent = ({
  value = 0,
  maxStars = 5,
  readOnly = true,
  onChange,
  size = 'md',
  showText = false,
  reviewsCount
}) => {
  const getStarSize = () => {
    switch (size) {
      case 'sm': return 14;
      case 'lg': return 22;
      default: return 18;
    }
  };

  const starSize = getStarSize();

  const handleStarClick = (index) => {
    if (!readOnly && onChange) {
      onChange(index + 1);
    }
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= maxStars; i++) {
      if (value >= i) {
        stars.push(
          <FaStar
            key={i}
            size={starSize}
            className="text-warning me-1 cursor-pointer"
            onClick={() => handleStarClick(i - 1)}
          />
        );
      } else if (value >= i - 0.5) {
        stars.push(
          <FaStarHalfAlt
            key={i}
            size={starSize}
            className="text-warning me-1 cursor-pointer"
            onClick={() => handleStarClick(i - 1)}
          />
        );
      } else {
        stars.push(
          <FaRegStar
            key={i}
            size={starSize}
            className="text-muted opacity-50 me-1 cursor-pointer"
            onClick={() => handleStarClick(i - 1)}
          />
        );
      }
    }
    return stars;
  };

  return (
    <div className="d-inline-flex align-items-center gap-1">
      <div className="d-flex align-items-center">{renderStars()}</div>
      {showText && (
        <span className="fw-bold ms-1 text-dark small">
          {value ? Number(value).toFixed(1) : 'N/A'}
          {reviewsCount !== undefined && (
            <span className="text-muted fw-normal ms-1">({reviewsCount})</span>
          )}
        </span>
      )}
    </div>
  );
};

export default RatingComponent;
