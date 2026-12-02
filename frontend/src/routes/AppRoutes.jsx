// React Router Configuration for FindMyPG Application

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import UserLayout from '../layouts/UserLayout';
import OwnerLayout from '../layouts/OwnerLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public Pages
import Home from '../pages/Home';
import SearchResults from '../pages/SearchResults';
import PGDetails from '../pages/PGDetails';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Contact from '../pages/Contact';
import About from '../pages/About';
import TermsOfService from '../pages/TermsOfService';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import NotFound from '../pages/NotFound';

// User Dashboard Pages
import UserDashboard from '../pages/user/UserDashboard';
import UserProfile from '../pages/user/UserProfile';
import UserWishlist from '../pages/user/UserWishlist';
import UserBookings from '../pages/user/UserBookings';
import UserPayments from '../pages/user/UserPayments';
import UserReviews from '../pages/user/UserReviews';
import UserSettings from '../pages/user/UserSettings';

// Owner Dashboard Pages
import OwnerDashboard from '../pages/owner/OwnerDashboard';
import OwnerProfile from '../pages/owner/OwnerProfile';
import AddPG from '../pages/owner/AddPG';
import ManagePG from '../pages/owner/ManagePG';
import BookingRequests from '../pages/owner/BookingRequests';
import OwnerReviews from '../pages/owner/OwnerReviews';

// Admin Dashboard Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageOwners from '../pages/admin/ManageOwners';
import ManageListings from '../pages/admin/ManageListings';
import ManageReviews from '../pages/admin/ManageReviews';
import ManageMessages from '../pages/admin/ManageMessages';
import AdminSettings from '../pages/admin/AdminSettings';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. PUBLIC WEBSITE ROUTES */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="pg/:id" element={<PGDetails />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="terms" element={<TermsOfService />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
      </Route>

      {/* 2. USER DASHBOARD ROUTES */}
      <Route path="/dashboard" element={<UserLayout />}>
        <Route index element={<UserDashboard />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="wishlist" element={<UserWishlist />} />
        <Route path="bookings" element={<UserBookings />} />
        <Route path="payments" element={<UserPayments />} />
        <Route path="reviews" element={<UserReviews />} />
        <Route path="settings" element={<UserSettings />} />
      </Route>

      {/* 3. OWNER DASHBOARD ROUTES */}
      <Route path="/owner" element={<OwnerLayout />}>
        <Route index element={<OwnerDashboard />} />
        <Route path="profile" element={<OwnerProfile />} />
        <Route path="add-pg" element={<AddPG />} />
        <Route path="manage-pg" element={<ManagePG />} />
        <Route path="bookings" element={<BookingRequests />} />
        <Route path="reviews" element={<OwnerReviews />} />
        <Route path="settings" element={<OwnerProfile />} />
      </Route>

      {/* 4. ADMIN DASHBOARD ROUTES */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="owners" element={<ManageOwners />} />
        <Route path="pgs" element={<ManageListings />} />
        <Route path="reviews" element={<ManageReviews />} />
        <Route path="messages" element={<ManageMessages />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* 5. FALLBACK 404 ROUTE */}
      <Route path="*" element={<PublicLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
