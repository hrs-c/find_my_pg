import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../api/client';
import { useAuth } from './AuthContext';

const PGContext = createContext(null);

export const PGProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [pgs, setPgs] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('findmypg_wishlist');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
    } catch {
      return [];
    }
  });
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  
  const [loading, setLoading] = useState(true);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      let pgUrl = '/pgs';
      if (currentUser?.role === 'ADMIN' || currentUser?.role === 'OWNER') {
        pgUrl = '/pgs?all=true';
      }

      const [pgsRes, bookingsRes, reviewsRes] = await Promise.all([
        apiClient.get(pgUrl),
        apiClient.get('/bookings'),
        apiClient.get('/reviews')
      ]);

      let fetchedPgs = pgsRes.data;
      // Filter so owners only see APPROVED or their own PGs
      if (currentUser?.role === 'OWNER') {
        fetchedPgs = fetchedPgs.filter(pg => pg.approvalStatus === 'APPROVED' || String(pg.owner?.id) === String(currentUser.id));
      }
      
      const allReviews = reviewsRes.data;
      // Dynamically sync review count and average rating from actual reviews table
      const syncedPgs = fetchedPgs.map((pg) => {
        const pgReviewsList = allReviews.filter((r) => String(r.pg?.id || r.pgId) === String(pg.id));
        const count = pgReviewsList.length;
        const avg = count > 0
          ? Number((pgReviewsList.reduce((acc, curr) => acc + (Number(curr.rating) || 0), 0) / count).toFixed(1))
          : (pg.rating || 0);
        return {
          ...pg,
          reviewsCount: count,
          rating: avg
        };
      });

      // Ensure all bookings have full PG object and details populated
      const enrichedBookings = bookingsRes.data.map((b) => {
        if (!b.pg || !b.pg.name) {
          const matchedPg = syncedPgs.find((p) => String(p.id) === String(b.pg?.id || b.pgId));
          if (matchedPg) {
            return {
              ...b,
              pg: matchedPg,
              pgName: matchedPg.name,
              location: `${matchedPg.area || ''}, ${matchedPg.city || ''}`
            };
          }
        }
        return b;
      });

      setPgs(syncedPgs);
      setBookings(enrichedBookings);
      setReviews(allReviews);

      // Clean up wishlist if it contains IDs not existing in current pgs
      setWishlist((prevWishlist) => {
        const valid = prevWishlist.filter((wId) => syncedPgs.some((p) => String(p.id) === String(wId)));
        return valid.length !== prevWishlist.length ? valid : prevWishlist;
      });
    } catch (error) {
      console.error("Error fetching data from API", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [currentUser?.id, currentUser?.role]);

  useEffect(() => {
    localStorage.setItem('findmypg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (pgId) => {
    setWishlist((prev) =>
      prev.map(String).includes(String(pgId)) 
        ? prev.filter((id) => String(id) !== String(pgId)) 
        : [...prev, String(pgId)]
    );
  };

  const addPG = async (newPgData) => {
    try {
      const response = await apiClient.post('/pgs', newPgData);
      setPgs((prev) => [response.data, ...prev]);
      return response.data;
    } catch (error) {
      console.error("Error adding PG", error);
    }
  };

  const updatePG = async (id, updatedData) => {
    try {
      const response = await apiClient.put(`/pgs/${id}`, updatedData);
      setPgs((prev) => prev.map((pg) => (pg.id === id ? response.data : pg)));
    } catch (error) {
      console.error("Error updating PG", error);
    }
  };

  const updatePGStatus = async (id, status, adminNote = null) => {
    try {
      const payload = { status };
      if (adminNote) payload.adminNote = adminNote;
      const response = await apiClient.put(`/pgs/${id}/status`, payload);
      setPgs((prev) => prev.map((pg) => (pg.id === id ? response.data : pg)));
    } catch (error) {
      console.error("Error updating PG status", error);
    }
  };

  const deletePG = async (id) => {
    try {
      await apiClient.delete(`/pgs/${id}`);
      setPgs((prev) => prev.filter((pg) => pg.id !== id));
    } catch (error) {
      console.error("Error deleting PG", error);
    }
  };

  const createBooking = async (bookingData) => {
    try {
      const fullPg = pgs.find((p) => String(p.id) === String(bookingData.pgId));
      const payload = {
        ...bookingData,
        pg: bookingData.pgId ? { id: bookingData.pgId } : undefined,
        user: bookingData.userId ? { id: bookingData.userId } : undefined
      };
      const response = await apiClient.post('/bookings', payload);
      let newBooking = response.data;
      if (newBooking && (!newBooking.pg?.name || !newBooking.pg?.address) && fullPg) {
        newBooking = {
          ...newBooking,
          pg: fullPg,
          pgName: fullPg.name,
          location: `${fullPg.area || ''}, ${fullPg.city || ''}`
        };
      }
      setBookings((prev) => [newBooking, ...prev]);
      return newBooking;
    } catch (error) {
      console.error("Error creating booking", error);
      throw error;
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      const response = await apiClient.put(`/bookings/${bookingId}/status?status=${encodeURIComponent(status)}`);
      setBookings((prev) =>
        prev.map((b) => (String(b.id) === String(bookingId) ? response.data : b))
      );
      return response.data;
    } catch (error) {
      console.error("Error updating booking status", error);
      throw error;
    }
  };

  const updateBookingPaymentStatus = async (bookingId, status) => {
    try {
      const response = await apiClient.put(`/bookings/${bookingId}/payment?status=${encodeURIComponent(status)}`);
      setBookings((prev) =>
        prev.map((b) => (String(b.id) === String(bookingId) ? response.data : b))
      );
      return response.data;
    } catch (error) {
      console.error("Error updating booking payment status", error);
      throw error;
    }
  };

  const addReview = async (reviewData) => {
    try {
      const payload = {
        ...reviewData,
        pg: reviewData.pgId ? { id: reviewData.pgId } : undefined,
        user: reviewData.userId ? { id: reviewData.userId } : undefined
      };
      const response = await apiClient.post('/reviews', payload);
      const newReview = response.data;
      setReviews((prev) => [newReview, ...prev]);

      // Dynamically update this PG's reviewsCount and rating in pgs state
      setPgs((prevPgs) =>
        prevPgs.map((p) => {
          if (String(p.id) === String(reviewData.pgId)) {
            const currentCount = p.reviewsCount || 0;
            const newCount = currentCount + 1;
            const newRating = Number((((p.rating || 0) * currentCount + Number(reviewData.rating)) / newCount).toFixed(1));
            return {
              ...p,
              reviewsCount: newCount,
              rating: newRating
            };
          }
          return p;
        })
      );
      return newReview;
    } catch (error) {
      console.error("Error adding review", error);
    }
  };

  const deleteReview = async (reviewId) => {
    try {
      await apiClient.delete(`/reviews/${reviewId}`);
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    } catch (error) {
      console.error("Error deleting review", error);
    }
  };

  return (
    <PGContext.Provider
      value={{
        pgs,
        wishlist,
        bookings,
        reviews,
        loading,
        toggleWishlist,
        addPG,
        updatePG,
        updatePGStatus,
        deletePG,
        createBooking,
        updateBookingStatus,
        updateBookingPaymentStatus,
        addReview,
        deleteReview,
        refreshData: fetchAllData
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
