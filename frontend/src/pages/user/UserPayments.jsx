import React, { useState, useEffect } from 'react';
import Modal from '../../components/Modal';
import apiClient from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { usePG } from '../../context/PGContext';
import { generateInvoicePDF } from '../../utils/invoicePdf';
import { FaCreditCard, FaDownload, FaCheckCircle, FaMoneyCheckAlt, FaPlus, FaQrcode } from 'react-icons/fa';

const UserPayments = () => {
  const { currentUser } = useAuth();
  const { bookings } = usePG();
  const [payments, setPayments] = useState([]);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);

  const userBookings = bookings.filter(b => String(b.user?.id) === String(currentUser?.id) || b.userName === currentUser?.name);
  const [selectedBookingId, setSelectedBookingId] = useState(userBookings[0]?.id || '');

  // Pay Form state
  const [payAmount, setPayAmount] = useState(userBookings[0]?.monthlyRent ? String(userBookings[0].monthlyRent) : '9500');
  const [payMethod, setPayMethod] = useState('UPI / GPay');
  const [paySuccessMsg, setPaySuccessMsg] = useState('');

  useEffect(() => {
    if (userBookings.length > 0 && !selectedBookingId) {
      setSelectedBookingId(userBookings[0].id);
      if (userBookings[0].monthlyRent) {
        setPayAmount(String(userBookings[0].monthlyRent));
      }
    }
  }, [userBookings]);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const userId = currentUser?.id;
        const response = await apiClient.get(userId ? `/payments?userId=${userId}` : '/payments');
        setPayments(response.data);
      } catch (error) {
        console.error("Failed to fetch payments", error);
      }
    };
    fetchPayments();
  }, [currentUser]);

  const handleMakePayment = async (e) => {
    e.preventDefault();
    const targetBookingId = selectedBookingId || userBookings[0]?.id;
    const newPay = {
      booking: targetBookingId ? { id: Number(targetBookingId) } : undefined,
      amount: Number(payAmount),
      type: 'Monthly Rent',
      method: payMethod,
      status: 'Success'
    };

    try {
      const response = await apiClient.post('/payments', newPay);
      setPaySuccessMsg('Payment Successful! Receipt generated.');
      setTimeout(() => {
        setPayments((prev) => [response.data, ...prev]);
        setPaySuccessMsg('');
        setIsPayModalOpen(false);
      }, 1500);
    } catch (error) {
      console.error("Failed to make payment", error);
    }
  };

  return (
    <div className="user-payments-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">Payment History & Rent Invoices</h4>
          <p className="text-muted small mb-0">View all past rent transactions and make instant online payments.</p>
        </div>
        <button onClick={() => setIsPayModalOpen(true)} className="btn btn-primary gradient-btn rounded-pill px-4 fw-bold">
          <FaPlus className="me-1" /> Pay Monthly Rent
        </button>
      </div>

      {/* Transactions Table */}
      <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        {payments.length === 0 ? (
          <div className="p-5 text-center">
            <div className="display-4 text-muted mb-3">💳</div>
            <h5 className="fw-bold text-dark">No Payment History Yet</h5>
            <p className="text-muted small mb-3">Your rent payment records will appear here once you make a payment.</p>
            <button onClick={() => setIsPayModalOpen(true)} className="btn btn-primary gradient-btn rounded-pill px-4 fw-bold">
              Make First Payment
            </button>
          </div>
        ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="p-3">Transaction ID</th>
                <th className="p-3">Type</th>
                <th className="p-3">Amount Paid</th>
                <th className="p-3">Payment Date</th>
                <th className="p-3">Method</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-end">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="p-3 fw-bold text-primary">{p.paymentReference || p.id}</td>
                  <td className="p-3"><span className="badge bg-light text-dark border">{p.type}</span></td>
                  <td className="p-3 fw-extrabold text-success">₹{p.amount?.toLocaleString()}</td>
                  <td className="p-3 text-muted small">{p.date}</td>
                  <td className="p-3 small"><FaCreditCard className="me-1 text-secondary" /> {p.method}</td>
                  <td className="p-3">
                    <span className="badge bg-success-subtle text-success border border-success rounded-pill px-3 py-1">
                      <FaCheckCircle className="me-1" /> {p.status}
                    </span>
                  </td>
                  <td className="p-3 text-end">
                    <button
                      onClick={() => {
                        // Find the booking for this payment if available
                        const booking = userBookings.find(b => String(b.id) === String(p.booking?.id));
                        if (booking) {
                          generateInvoicePDF(booking, currentUser);
                        } else {
                          // Fallback: generate with payment data
                          generateInvoicePDF({ 
                            bookingReference: p.paymentReference,
                            pg: { name: 'PG Property', address: '' },
                            user: { name: currentUser?.name, email: currentUser?.email },
                            roomType: 'N/A',
                            monthlyRent: p.amount,
                            deposit: 0,
                            moveInDate: p.date,
                            bookingDate: p.date,
                            paymentStatus: p.status
                          }, currentUser);
                        }
                      }}
                      className="btn btn-outline-secondary btn-sm rounded-circle p-2"
                      title="Download Receipt"
                    >
                      <FaDownload size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>

      {/* Make Payment Modal Simulation */}
      <Modal isOpen={isPayModalOpen} onClose={() => setIsPayModalOpen(false)} title="Make Online Rent Payment">
        {paySuccessMsg ? (
          <div className="alert alert-success p-3 rounded-4 text-center">
            <FaCheckCircle className="display-4 text-success mb-2" />
            <h5 className="fw-bold">{paySuccessMsg}</h5>
          </div>
        ) : (
          <form onSubmit={handleMakePayment}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Select Property / Booking</label>
              <select
                className="form-select bg-light"
                value={selectedBookingId}
                onChange={(e) => {
                  setSelectedBookingId(e.target.value);
                  const b = userBookings.find(bk => String(bk.id) === String(e.target.value));
                  if (b?.monthlyRent) setPayAmount(String(b.monthlyRent));
                }}
              >
                {userBookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.pg?.name || b.pgName || `Booking #${b.id}`} - ₹{b.monthlyRent}/mo
                  </option>
                ))}
                {userBookings.length === 0 && <option value="">General Payment</option>}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark small">Rent Amount (₹)</label>
              <input
                type="number"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="form-control bg-light fw-bold text-primary fs-5"
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark small">Payment Method</label>
              <div className="row g-2">
                {['UPI / GPay', 'Credit / Debit Card', 'Net Banking'].map((m) => (
                  <div key={m} className="col-4">
                    <div
                      onClick={() => setPayMethod(m)}
                      className={`p-2 rounded-3 border text-center cursor-pointer extra-small fw-bold ${payMethod === m ? 'bg-primary text-white border-primary' : 'bg-light text-dark'
                        }`}
                    >
                      {m}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {payMethod === 'UPI / GPay' && (
              <div className="p-3 bg-light rounded-3 text-center mb-3 border">
                <FaQrcode className="display-4 text-primary mb-2" />
                <span className="text-muted extra-small d-block">Scan QR or enter UPI ID: findmypg@upi</span>
              </div>
            )}

            <button type="submit" className="btn btn-success rounded-pill py-2 w-100 fw-bold">
              Confirm Payment of ₹{Number(payAmount).toLocaleString()}
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default UserPayments;
