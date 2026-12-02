// User Wishlist Page Component

import React from 'react';
import { usePG } from '../../context/PGContext';
import PGCard from '../../components/PGCard';
import EmptyState from '../../components/EmptyState';

const UserWishlist = () => {
  const { pgs, wishlist } = usePG();
  const wishlistedPGs = pgs.filter((p) => wishlist.map(String).includes(String(p.id)));

  return (
    <div className="user-wishlist-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-dark mb-1">My Saved Wishlist</h4>
          <p className="text-muted small mb-0">View and manage your favorite PG accommodations.</p>
        </div>
        <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill fw-bold">
          {wishlistedPGs.length} Saved Properties
        </span>
      </div>

      {wishlistedPGs.length === 0 ? (
        <EmptyState
          iconType="wishlist"
          title="Your Wishlist is Empty"
          description="You haven't saved any PG accommodations to your wishlist yet. Explore our listings and click the heart icon to save your top choices!"
          actionText="Explore PGs Now"
          actionLink="/search"
        />
      ) : (
        <div className="row g-4">
          {wishlistedPGs.map((pg) => (
            <div key={pg.id} className="col-md-6 col-lg-4">
              <PGCard pg={pg} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserWishlist;
