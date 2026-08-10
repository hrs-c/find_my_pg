// PG Context - Handles PG Listings, Search Filters, Wishlist, & Bookings State

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_PGS, MOCK_BOOKINGS, MOCK_REVIEWS } from '../data/mockData';

const PGContext = createContext(null);

export const PGProvider = ({ children }) => {
  // PG Listings State
  const [pgs, setPgs] = useState(() => {
    const saved = localStorage.getItem('findmypg_pgs');
    if (!saved) return MOCK_PGS;
    try {
      const parsed = JSON.parse(saved);
      const hasAhmedabad = Array.isArray(parsed) && parsed.some((p) => p.city === 'Ahmedabad' || p.address?.includes('Ahmedabad'));
      return hasAhmedabad && parsed.length > 0 ? parsed : MOCK_PGS;
    } catch {
      return MOCK_PGS;
    }
  });

  // Wishlist State (Array of PG IDs)
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('findmypg_wishlist');
    return saved ? JSON.parse(saved) : ['pg-amd-101'];
  });

  // Bookings State
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('findmypg_bookings');
    const parsed = saved ? JSON.parse(saved) : [];
    return parsed.length > 0 ? parsed : MOCK_BOOKINGS;
  });

  // Reviews State
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('findmypg_reviews');
    const parsed = saved ? JSON.parse(saved) : [];
    return parsed.length > 0 ? parsed : MOCK_REVIEWS;
  });

  // Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem('findmypg_pgs', JSON.stringify(pgs));
  }, [pgs]);

  useEffect(() => {
    localStorage.setItem('findmypg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('findmypg_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('findmypg_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Wishlist Toggle
  const toggleWishlist = (pgId) => {
    setWishlist((prev) =>
      prev.includes(pgId) ? prev.filter((id) => id !== pgId) : [...prev, pgId]
    );
  };

  // Add / Edit / Delete PG (Owner/Admin Action)
  const addPG = (newPgData) => {
    const created = {
      ...newPgData,
      id: `pg-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      isVerified: true
    };
    setPgs((prev) => [created, ...prev]);
    return created;
  };

  const updatePG = (id, updatedData) => {
    setPgs((prev) => prev.map((pg) => (pg.id === id ? { ...pg, ...updatedData } : pg)));
  };

  const deletePG = (id) => {
    setPgs((prev) => prev.filter((pg) => pg.id !== id));
  };

  // Booking Actions
  const createBooking = (bookingData) => {
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
      paymentStatus: 'Pending',
      bookingDate: new Date().toISOString().split('T')[0],
      ...bookingData
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  // Add Review
  const addReview = (reviewData) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      ...reviewData
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <PGContext.Provider
      value={{
        pgs,
        wishlist,
        bookings,
        reviews,
        toggleWishlist,
        addPG,
        updatePG,
        deletePG,
        createBooking,
        updateBookingStatus,
        addReview
      }}
    >
      {children}
    </PGContext.Provider>
  );
};

export const usePG = () => {
  const context = useContext(PGContext);
  if (!context) {
    throw new Error('usePG must be used within a PGProvider');
  }
  return context;
};
