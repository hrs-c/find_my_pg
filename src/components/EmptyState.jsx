// Empty State Component - Shown when search results, wishlist, or bookings have 0 items

import React from 'react';
import { FaSearch, FaHeart, FaCalendarTimes, FaInbox } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const EmptyState = ({
  iconType = 'search',
  title = 'No Data Found',
  description = 'We could not find any matching items for your criteria.',
  actionText,
  actionLink,
  onActionClick
}) => {
  const renderIcon = () => {
    switch (iconType) {
      case 'wishlist':
        return <FaHeart className="text-danger display-4 mb-3 opacity-50" />;
      case 'booking':
        return <FaCalendarTimes className="text-warning display-4 mb-3 opacity-50" />;
      case 'search':
        return <FaSearch className="text-primary display-4 mb-3 opacity-50" />;
      default:
        return <FaInbox className="text-secondary display-4 mb-3 opacity-50" />;
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 p-5 text-center my-4 bg-white">
      <div className="d-flex justify-content-center">{renderIcon()}</div>
      <h4 className="fw-bold text-dark mb-2">{title}</h4>
      <p className="text-muted mx-auto" style={{ maxWidth: '450px' }}>
        {description}
      </p>
      {(actionText && (actionLink || onActionClick)) && (
        <div className="mt-3">
          {actionLink ? (
            <Link to={actionLink} className="btn btn-primary gradient-btn rounded-pill px-4">
              {actionText}
            </Link>
          ) : (
            <button onClick={onActionClick} className="btn btn-primary gradient-btn rounded-pill px-4">
              {actionText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
