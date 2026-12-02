// Owner Reviews Page Component

import React, { useState } from 'react';
import { usePG } from '../../context/PGContext';
import ReviewCard from '../../components/ReviewCard';
import Modal from '../../components/Modal';
import { FaReply, FaStar } from 'react-icons/fa';

import { useAuth } from '../../context/AuthContext';
import EmptyState from '../../components/EmptyState';

const OwnerReviews = () => {
  const { pgs, reviews } = usePG();
  const { currentUser } = useAuth();
  const [replyingReview, setReplyingReview] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replies, setReplies] = useState({});

  const ownerPGs = pgs.filter((p) => String(p.owner?.id) === String(currentUser?.id) || p.owner?.email === currentUser?.email);
  const ownerReviews = reviews.filter((r) => ownerPGs.some((p) => String(p.id) === String(r.pg?.id || r.pgId) || (p.name && p.name === (r.pg?.name || r.pgName))));

  const handleSendReply = (e) => {
    e.preventDefault();
    setReplies((prev) => ({ ...prev, [replyingReview.id]: replyText }));
    setReplyText('');
    setReplyingReview(null);
  };

  return (
    <div className="owner-reviews-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">Reviews & Ratings</h4>
          <p className="text-muted small mb-0">Read reviews for your PG properties and post official owner responses.</p>
        </div>
      </div>

      {ownerReviews.length === 0 ? (
        <EmptyState
          iconType="search"
          title="No Reviews Yet"
          description="There are no reviews submitted for your properties yet."
        />
      ) : (
        <div className="row g-4">
          {ownerReviews.map((rev) => (
            <div key={rev.id} className="col-md-6">
              <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 h-100 position-relative">
                <ReviewCard review={rev} />

                {replies[rev.id] ? (
                  <div className="mt-3 p-3 bg-light rounded-3 border-start border-4 border-success">
                    <span className="fw-bold text-success extra-small d-block">OWNER RESPONSE:</span>
                    <p className="text-dark small mb-0">{replies[rev.id]}</p>
                  </div>
                ) : (
                  <div className="mt-3 text-end">
                    <button onClick={() => setReplyingReview(rev)} className="btn btn-outline-success btn-sm rounded-pill px-3">
                      <FaReply className="me-1" /> Reply to Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply Modal */}
      {replyingReview && (
        <Modal isOpen={!!replyingReview} onClose={() => setReplyingReview(null)} title="Respond to Review">
          <form onSubmit={handleSendReply}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Your Official Response</label>
              <textarea
                rows="4"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="form-control bg-light"
                placeholder="Thank the tenant or address their concern..."
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-success rounded-pill px-4 py-2 w-100 fw-bold">
              Submit Owner Response
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default OwnerReviews;
