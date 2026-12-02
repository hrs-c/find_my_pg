// Notification Bell Component - Dropdown for system & booking alerts

import React, { useState } from 'react';
import { FaBell, FaCheckCircle, FaInfoCircle, FaCalendarCheck, FaTimes } from 'react-icons/fa';

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Booking Request',
      message: 'Prayag Gohil requested double sharing room in Navrangpura PG.',
      time: '10 mins ago',
      read: false,
      icon: FaCheckCircle,
      type: 'success'
    },
    {
      id: 2,
      title: 'PG Verification Complete',
      message: 'Your property in Bodakdev, Ahmedabad has been verified!',
      time: '2 hours ago',
      read: false,
      icon: FaCalendarCheck,
      type: 'primary'
    }
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="position-relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-light rounded-circle position-relative p-2 shadow-sm border"
        type="button"
        title="View Notifications"
        style={{ width: '40px', height: '40px' }}
      >
        <FaBell className="text-dark" size={18} />
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
            <span className="visually-hidden">New alerts</span>
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="position-absolute end-0 shadow-lg border-0 rounded-4 p-0 mt-2 bg-white z-3"
          style={{ width: '320px', top: '100%' }}
        >
          <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-light rounded-top-4">
            <h6 className="fw-bold mb-0 text-dark">Notifications</h6>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="btn btn-sm btn-link text-decoration-none p-0 small">
                Mark all read
              </button>
            )}
          </div>

          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-muted small">No new notifications</div>
            ) : (
              notifications.map((n) => {
                const IconComponent = n.icon;
                return (
                  <div
                    key={n.id}
                    className={`p-3 border-bottom d-flex gap-3 align-items-start ${
                      n.read ? 'bg-white opacity-75' : 'bg-light bg-opacity-50'
                    }`}
                  >
                    <div className={`p-2 rounded-circle text-white bg-${n.type} me-1 mt-1`}>
                      <IconComponent size={14} />
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <h6 className="fw-bold mb-0 text-dark extra-small">{n.title}</h6>
                        <button
                          onClick={() => removeNotification(n.id)}
                          className="btn btn-sm text-muted p-0 border-0"
                          title="Dismiss"
                        >
                          <FaTimes size={10} />
                        </button>
                      </div>
                      <p className="text-secondary extra-small mb-1">{n.message}</p>
                      <small className="text-muted extra-small">{n.time}</small>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
