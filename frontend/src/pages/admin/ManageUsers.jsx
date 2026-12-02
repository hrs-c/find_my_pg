import React, { useState, useEffect } from 'react';
import { FaUser, FaSearch, FaBan, FaCheckCircle, FaTrash } from 'react-icons/fa';
import apiClient from '../../api/client';
import EmptyState from '../../components/EmptyState';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await apiClient.get('/users');
        setUsers(response.data.filter(u => u.role === 'USER'));
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };
    fetchUsers();
  }, []);

  const toggleUserStatus = async (id) => {
    const user = users.find(u => u.id === id);
    if (!user) return;
    try {
      const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
      await apiClient.put(`/users/${id}`, { ...user, status: newStatus });
      setUsers((prevUsers) =>
        prevUsers.map((u) => (u.id === id ? { ...u, status: newStatus } : u))
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this tenant user account?')) {
      try {
        await apiClient.delete(`/users/${id}`);
        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
      } catch (error) {
        console.error("Failed to delete user", error);
      }
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-manage-users-page">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold text-dark mb-1">Manage Tenant User Accounts</h4>
          <p className="text-muted small mb-0">Audit registered tenants, toggle account suspension, or purge user records.</p>
        </div>

        <div className="position-relative" style={{ minWidth: '260px' }}>
          <input
            type="text"
            className="form-control rounded-pill ps-5 bg-white shadow-sm"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <EmptyState
          iconType="search"
          title="No Registered Users Found"
          description="There are currently no tenant user accounts matching your search parameters."
        />
      ) : (
        <div className="card custom-card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="p-3">User Profile</th>
                  <th className="p-3">Email Address</th>
                  <th className="p-3">Phone Number</th>
                  <th className="p-3">Joined Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="p-3">
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
                          alt={user.name}
                          className="rounded-circle"
                          width="36"
                          height="36"
                        />
                        <span className="fw-bold text-dark">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-muted">{user.email}</td>
                    <td className="p-3 text-muted">{user.phone}</td>
                    <td className="p-3 text-muted small">{user.joinedDate}</td>
                    <td className="p-3">
                      <span
                        className={`badge rounded-pill px-3 py-1 ${
                          user.status === 'Active'
                            ? 'bg-success-subtle text-success border border-success'
                            : 'bg-danger-subtle text-danger border border-danger'
                        }`}
                      >
                        {user.status || 'Active'}
                      </span>
                    </td>
                    <td className="p-3 text-end">
                      <div className="btn-group">
                        <button
                          onClick={() => toggleUserStatus(user.id)}
                          className={`btn btn-sm ${
                            user.status === 'Active' ? 'btn-outline-warning' : 'btn-outline-success'
                          }`}
                          title={user.status === 'Active' ? 'Suspend User' : 'Activate User'}
                        >
                          {user.status === 'Active' ? <FaBan size={14} /> : <FaCheckCircle size={14} />}
                        </button>
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="btn btn-sm btn-outline-danger"
                          title="Delete User Account"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
