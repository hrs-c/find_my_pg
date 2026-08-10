import React, { useState } from 'react';
import { usePG } from '../../context/PGContext';
import RatingComponent from '../../components/RatingComponent';
import { FaTrash, FaStar, FaBuilding } from 'react-icons/fa';
import EmptyState from '../../components/EmptyState';

const ManageReviews = () => {
  // Read reviews from global PG context
  const { reviews: contextReviews } = usePG();

  // Manage local reviews state so deletion reflects immediately in UI
  const [reviewsList, setReviewsList] = useState(contextReviews);

  // Handler to delete a review from moderation table
  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to remove this tenant review?')) {
      setReviewsList((prev) => prev.filter((r) => r.id !== reviewId));
    }
  };

  return (
    <div className="admin-manage-reviews-page">
      {/* Header Banner */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">Tenant Reviews Moderation</h4>
          <p className="text-muted small mb-0">Audit ratings, reviews, and remove abusive or fake tenant feedback.</p>
        </div>
      </div>

      {/* Reviews Table or Empty State */}
      {reviewsList.length === 0 ? (
        <EmptyState
          iconType="reviews"
          title="No Reviews Found"
          description="There are currently no tenant reviews to moderate."
        />
      ) : (
        <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="p-3">PG Property</th>
                  <th className="p-3">Tenant Name</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Review Comment</th>
                  <th className="p-3">Date</th>
                  <th className="p-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {reviewsList.map((rev) => (
                  <tr key={rev.id}>
                    <td className="p-3 fw-bold text-dark">{rev.pgName}</td>
                    <td className="p-3 text-primary fw-semibold">{rev.userName}</td>
                    <td className="p-3">
                      <RatingComponent value={rev.rating} showText={true} size="sm" />
                    </td>
                    <td className="p-3 text-secondary small" style={{ maxWidth: '300px' }}>
                      "{rev.comment}"
                    </td>
                    <td className="p-3 text-muted extra-small">{rev.date}</td>
                    <td className="p-3 text-end">
                      <button
                        onClick={() => handleDeleteReview(rev.id)}
                        className="btn btn-outline-danger btn-sm rounded-circle p-2"
                        title="Delete Review"
                      >
                        <FaTrash size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageReviews;
