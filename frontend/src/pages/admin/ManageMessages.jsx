import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaCheckCircle, FaReply, FaClock, FaUser, FaPhone } from 'react-icons/fa';
import apiClient from '../../api/client';
import EmptyState from '../../components/EmptyState';

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchMessages = async () => {
    try {
      const response = await apiClient.get('/contact');
      setMessages(response.data);
    } catch (error) {
      console.error("Failed to fetch contact messages", error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await apiClient.put(`/contact/${id}/status?status=${status}`);
      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, status } : msg))
      );
    } catch (error) {
      console.error("Failed to update message status", error);
    }
  };

  const filteredMessages = messages.filter((m) => {
    if (filterStatus === 'All') return true;
    return m.status === filterStatus;
  });

  return (
    <div className="admin-manage-messages-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">Support Inquiries & Contact Messages</h4>
          <p className="text-muted small mb-0">View user inquiries submitted via the Contact form and update resolution status.</p>
        </div>

        <div className="btn-group bg-white p-1 rounded-pill shadow-sm border">
          {['All', 'Unread', 'Read', 'Responded'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`btn btn-sm rounded-pill fw-bold ${filterStatus === st ? 'btn-primary' : 'btn-light text-muted'}`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filteredMessages.length === 0 ? (
        <EmptyState
          iconType="search"
          title={`No ${filterStatus !== 'All' ? filterStatus : ''} Messages Found`}
          description="There are currently no support inquiries matching this status."
        />
      ) : (
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
              <div className="list-group list-group-flush">
                {filteredMessages.map((msg) => (
                  <button
                    key={msg.id}
                    onClick={() => {
                      setSelectedMessage(msg);
                      if (msg.status === 'Unread') {
                        handleUpdateStatus(msg.id, 'Read');
                      }
                    }}
                    className={`list-group-item list-group-item-action p-3 text-start border-bottom ${
                      selectedMessage?.id === msg.id ? 'bg-light border-start border-4 border-primary' : ''
                    }`}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <h6 className="fw-bold text-dark mb-0">{msg.name}</h6>
                      <span className={`badge rounded-pill ${
                        msg.status === 'Unread' ? 'bg-danger' : msg.status === 'Responded' ? 'bg-success' : 'bg-secondary'
                      }`}>
                        {msg.status || 'Unread'}
                      </span>
                    </div>
                    <div className="text-primary fw-semibold small mb-1">{msg.subject || 'General Inquiry'}</div>
                    <p className="text-muted extra-small text-truncate mb-1">{msg.message}</p>
                    <span className="text-muted extra-small">{msg.date} • Ref: {msg.messageReference}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            {selectedMessage ? (
              <div className="card custom-card border-0 p-4 bg-white shadow-sm rounded-4 sticky-top" style={{ top: '90px' }}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="fw-bold text-dark mb-1">{selectedMessage.subject || 'Inquiry'}</h5>
                    <span className="badge bg-light text-secondary border">{selectedMessage.messageReference}</span>
                  </div>
                  <span className={`badge ${selectedMessage.status === 'Responded' ? 'bg-success' : 'bg-primary'}`}>
                    {selectedMessage.status}
                  </span>
                </div>

                <div className="bg-light p-3 rounded-3 mb-3 small">
                  <div className="mb-1"><FaUser className="me-2 text-primary" /> <strong>Sender:</strong> {selectedMessage.name}</div>
                  <div className="mb-1"><FaEnvelope className="me-2 text-primary" /> <strong>Email:</strong> <a href={`mailto:${selectedMessage.email}`} className="text-decoration-none">{selectedMessage.email}</a></div>
                  {selectedMessage.phone && (
                    <div><FaPhone className="me-2 text-primary" /> <strong>Phone:</strong> <a href={`tel:${selectedMessage.phone}`} className="text-decoration-none">{selectedMessage.phone}</a></div>
                  )}
                </div>

                <h6 className="fw-bold text-dark small mb-2">Message Body:</h6>
                <div className="p-3 bg-light rounded-3 text-secondary small mb-4" style={{ minHeight: '120px', whiteSpace: 'pre-wrap' }}>
                  {selectedMessage.message}
                </div>

                <div className="d-flex gap-2">
                  {selectedMessage.status !== 'Responded' && (
                    <button
                      onClick={() => handleUpdateStatus(selectedMessage.id, 'Responded')}
                      className="btn btn-success btn-sm rounded-pill px-3 fw-bold"
                    >
                      <FaCheckCircle className="me-1" /> Mark as Responded
                    </button>
                  )}
                  {selectedMessage.status === 'Responded' && (
                    <button
                      onClick={() => handleUpdateStatus(selectedMessage.id, 'Read')}
                      className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                    >
                      Reopen Inquiry
                    </button>
                  )}
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'FindMyPG Support')}`}
                    className="btn btn-outline-primary btn-sm rounded-pill px-3"
                  >
                    <FaReply className="me-1" /> Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="card custom-card border-0 p-5 bg-white shadow-sm rounded-4 text-center text-muted">
                <FaEnvelope size={32} className="mx-auto text-muted opacity-50 mb-2" />
                <p className="mb-0">Select a message from the list to view its full details and take action.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageMessages;
