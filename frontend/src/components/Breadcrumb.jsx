// Breadcrumb Component - Page location hierarchy navigation

import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav aria-label="breadcrumb" className="my-3">
      <ol className="breadcrumb mb-0 bg-white p-3 rounded-4 shadow-sm border small align-items-center">
        <li className="breadcrumb-item d-flex align-items-center">
          <Link to="/" className="text-decoration-none text-primary fw-semibold d-flex align-items-center gap-1">
            <FaHome /> Home
          </Link>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={idx}>
              <FaChevronRight size={10} className="mx-2 text-muted opacity-50" />
              <li className={`breadcrumb-item ${isLast ? 'active fw-bold text-dark' : ''}`}>
                {isLast || !item.path ? (
                  <span>{item.label}</span>
                ) : (
                  <Link to={item.path} className="text-decoration-none text-secondary">
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
