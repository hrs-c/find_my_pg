// Reusable Review Card Component

import React from 'react';
import RatingComponent from './RatingComponent';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewCard = ({ review }) => {
  return (
    <div className="card custom-card border-0 p-4 h-100 shadow-sm rounded-4 bg-white position-relative">
      <FaQuoteLeft className="position-absolute top-0 end-0 m-3 text-primary opacity-10 fs-1" />
      <div className="d-flex align-items-center gap-3 mb-3">
        <img
          src={review.user?.avatar || review.userAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
          alt={review.user?.name || review.userName}
          className="rounded-circle border"
          width="48"
          height="48"
        />
        <div>
          <h6 className="fw-bold mb-0 text-dark">{review.user?.name || review.userName}</h6>
          <span className="text-muted extra-small">{review.date}</span>
        </div>
      </div>

      <div className="mb-2">
        <RatingComponent value={review.rating} showText={true} size="sm" />
      </div>

      <p className="text-secondary small mb-0 lh-base">
        "{review.comment}"
      </p>
    </div>
  );
};

export default ReviewCard;
