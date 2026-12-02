// Search Results Page Component

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import AdvancedFilterSidebar from '../components/AdvancedFilterSidebar';
import PGCard from '../components/PGCard';
import Breadcrumb from '../components/Breadcrumb';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import { usePG } from '../context/PGContext';
import { FaSortAmountDown, FaTh, FaList } from 'react-icons/fa';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const { pgs } = usePG();

  // Query Params
  const locationParam = searchParams.get('location') || '';
  const genderParam = searchParams.get('gender') || '';
  const roomTypeParam = searchParams.get('roomType') || '';
  const queryParam = searchParams.get('q') || '';
  const verifiedParam = searchParams.get('verifiedOnly') === 'true';

  // Filter & Sort State
  const [filters, setFilters] = useState({
    maxPrice: 25000,
    genders: genderParam ? [genderParam] : [],
    roomTypes: roomTypeParam ? [roomTypeParam] : [],
    amenities: [],
    verifiedOnly: verifiedParam
  });

  const [sortBy, setSortBy] = useState('rating'); // 'rating', 'price-low', 'price-high'
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filtered & Sorted Listings
  const filteredPGs = useMemo(() => {
    const publicPgs = pgs.filter(pg => pg.approvalStatus === 'APPROVED' || !pg.approvalStatus);
    return publicPgs.filter((pg) => {
      // City / Location / Keyword matching
      if (locationParam && locationParam.trim() !== '') {
        const locLower = locationParam.trim().toLowerCase();
        const cityMatch = pg.city?.toLowerCase().includes(locLower);
        const areaMatch = pg.area?.toLowerCase().includes(locLower);
        const addressMatch = pg.address?.toLowerCase().includes(locLower);
        
        if (!cityMatch && !areaMatch && !addressMatch) return false;
      }

      // Keyword matching (from SearchBar q param)
      if (queryParam && queryParam.trim() !== '') {
        const qLower = queryParam.trim().toLowerCase();
        const nameMatch = pg.name?.toLowerCase().includes(qLower);
        const taglineMatch = pg.tagline?.toLowerCase().includes(qLower);
        if (!nameMatch && !taglineMatch) return false;
        
      }

      // Max price
      if (pg.price > filters.maxPrice) return false;

      // Gender filter
      if (filters.genders.length > 0 && !filters.genders.includes(pg.gender)) return false;

      // Verified filter
      if (filters.verifiedOnly && !pg.isVerified) return false;

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((a) => pg.amenities?.includes(a));
        if (!hasAllAmenities) return false;
      }

      // Room Types filter
      if (filters.roomTypes && filters.roomTypes.length > 0) {
        const hasRoomType = filters.roomTypes.some((rt) =>
          pg.roomTypes?.some((r) => r.type?.toLowerCase().includes(rt.toLowerCase()))
        );
        if (!hasRoomType) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return b.rating - a.rating; // Default rating high to low
    });
  }, [pgs, locationParam, queryParam, filters, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPGs.length / itemsPerPage);
  const currentItems = filteredPGs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="search-results-page bg-light py-4 min-vh-100">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={[{ label: 'Explore PGs', path: '/search' }, { label: locationParam || 'All Cities' }]} />

        {/* Top Search Bar */}
        <div className="mb-4">
          <SearchBar
            initialLocation={locationParam}
            initialGender={genderParam}
            initialRoomType={roomTypeParam}
            initialQuery={queryParam}
          />
        </div>

        <div className="row g-4">
          {/* Left Column: Filter Sidebar */}
          <div className="col-lg-3">
            <AdvancedFilterSidebar
              filters={filters}
              onFilterChange={(newFilters) => {
                setFilters(newFilters);
                setCurrentPage(1);
              }}
              onReset={() => {
                setFilters({ maxPrice: 25000, genders: [], roomTypes: [], amenities: [], verifiedOnly: false });
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Right Column: Search Results */}
          <div className="col-lg-9">
            {/* Results Header Bar */}
            <div className="card custom-card border-0 p-3 mb-4 bg-white d-flex flex-row justify-content-between align-items-center flex-wrap gap-2">
              <div>
                <h5 className="fw-bold mb-0 text-dark">
                  Found <span className="text-primary">{filteredPGs.length}</span> Verified PGs
                </h5>
                <span className="text-muted extra-small">
                  Showing available accommodations in {locationParam || 'all locations'}
                </span>
              </div>

              <div className="d-flex align-items-center gap-2">
                <FaSortAmountDown className="text-muted" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select form-select-sm border-0 bg-light fw-semibold shadow-none"
                  style={{ width: '180px' }}
                >
                  <option value="rating">Sort by: Top Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Results PG Cards Grid */}
            {filteredPGs.length === 0 ? (
              <EmptyState
                iconType="search"
                title="No PGs Found"
                description="We couldn't find any PG matching your exact location or filter criteria. Try expanding your price range or clearing filters."
                actionText="Reset Filters"
                onActionClick={() => setFilters({ maxPrice: 25000, genders: [], roomTypes: [], amenities: [], verifiedOnly: false })}
              />
            ) : (
              <>
                <div className="row g-4">
                  {currentItems.map((pg) => (
                    <div key={pg.id} className="col-md-6 col-lg-4">
                      <PGCard pg={pg} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(p) => setCurrentPage(p)}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
