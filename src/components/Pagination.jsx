// Pagination Component - Reusable page numbers & Next/Previous navigation

import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="d-flex justify-content-center my-4">
      <ul className="pagination pagination-rounded gap-1">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-item page-link border-0 shadow-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '40px', height: '40px' }}
            onClick={() => onPageChange && onPageChange(currentPage - 1)}
          >
            <FaChevronLeft size={12} />
          </button>
        </li>

        {pages.map((page) => (
          <li key={page} className="page-item">
            <button
              className={`page-link border-0 shadow-sm rounded-circle fw-bold ${
                currentPage === page ? 'bg-primary text-white' : 'text-dark bg-white'
              }`}
              style={{ width: '40px', height: '40px' }}
              onClick={() => onPageChange && onPageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-item page-link border-0 shadow-sm rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '40px', height: '40px' }}
            onClick={() => onPageChange && onPageChange(currentPage + 1)}
          >
            <FaChevronRight size={12} />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
