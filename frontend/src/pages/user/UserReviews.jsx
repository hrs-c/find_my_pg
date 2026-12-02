// User Reviews Page Component

import React from 'react';
import { Link } from 'react-router-dom';
import { usePG } from '../../context/PGContext';
import { useAuth } from '../../context/AuthContext';
import RatingComponent from '../../components/RatingComponent';
import EmptyState from '../../components/EmptyState';
import { FaTrash, FaStar, FaBuilding } from 'react-icons/fa';

const UserReviews = () => {
  const { reviews } = usePG();
  const { currentUser } = useAuth();

  const userReviews = reviews.filter(r => String(r.user?.id) === String(currentUser?.id) || (currentUser?.name && r.userName === currentUser?.name));

  return (
    <div className="user-reviews-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">My Submitted Reviews</h4>
          <p className="text-muted small mb-0">View all feedback you have submitted for PG properties.</p>
        </div>
        <span className="badge bg-warning-subtle text-warning-emphasis px-3 py-2 rounded-pill fw-bold">
          {userReviews.length} Reviews
        </span>
      </div>

      {userReviews.length === 0 ? (
        <EmptyState
          iconType="search"
          title="No Reviews Submitted Yet"
          description="You haven't written any reviews for PG accommodations yet. Visit PG details page to write your first review."
          actionText="Explore PGs"
          actionLink="/search"
        />
      ) : (
        <div className="row g-4">
          {userReviews.map((rev) => (
            <div key={rev.id} className="col-md-6">
              <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 h-100">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <FaBuilding className="text-primary fs-5" />
                    <div>
                      <h6 className="fw-bold mb-0">
                        {rev.pg?.id || rev.pgId ? (
                          <Link to={`/pg/${rev.pg?.id || rev.pgId}`} className="text-dark text-decoration-none hover-primary" title={rev.pg?.name || rev.pgName}>
                            {rev.pg?.name || rev.pgName || 'PG Accommodation'}
                          </Link>
                        ) : (
                          <span className="text-dark">{rev.pg?.name || rev.pgName || 'PG Accommodation'}</span>
                        )}
                      </h6>
                      <span className="text-muted extra-small">Posted on: {rev.date}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-2">
                  <RatingComponent value={rev.rating} showText={true} size="sm" />
                </div>

                <p className="text-secondary small mb-0 lh-base">
                  "{rev.comment}"
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserReviews;
