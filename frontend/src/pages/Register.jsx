import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../constants';
import { FaBuilding, FaUser, FaUserTie, FaUserShield, FaPhone, FaLock, FaEnvelope, FaUserPlus, FaGoogle } from 'react-icons/fa';
import { GoogleLogin } from '@react-oauth/google';

const Register = () => {
  const navigate = useNavigate();
  const { currentUser, register, loginWithGoogle } = useAuth();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const paramRole = searchParams.get('role') || location.state?.role;
  const initialRole =
    paramRole === ROLES.OWNER || paramRole === 'OWNER'
      ? ROLES.OWNER
      : paramRole === ROLES.ADMIN || paramRole === 'ADMIN'
        ? ROLES.ADMIN
        : ROLES.USER;

  const [role, setRole] = useState(initialRole);
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'OWNER') navigate('/owner');
      else if (currentUser.role === 'ADMIN') navigate('/admin');
      else navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    agreeTerms: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!formData.agreeTerms) {
      setErrorMsg('Please accept Terms of Service to register.');
      return;
    }

    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role
    });

    if (result.success) {
      if (role === ROLES.OWNER) {
        navigate('/owner');
      } else if (role === ROLES.ADMIN) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setErrorMsg(result.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="register-page bg-light py-5 min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card custom-card border-0 shadow-lg rounded-4 overflow-hidden bg-white p-4 p-md-5">
              <div className="text-center mb-4">
                <Link to="/" className="d-inline-flex align-items-center gap-2 fw-extrabold fs-3 text-primary text-decoration-none mb-2">
                  <FaBuilding className="text-primary" /> FindMy<span className="text-secondary">PG</span>
                </Link>
                <h4 className="fw-bold text-dark">Create Your Account</h4>
                <p className="text-muted small">Join FindMyPG as a User or PG Owner</p>
              </div>

              {errorMsg && <div className="alert alert-danger p-2 small text-center mb-4">{errorMsg}</div>}

              {/* Role Switcher */}
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark small d-block text-center mb-2">Select Registration Role:</label>
                <div className="btn-group w-100 bg-light p-1 rounded-3">
                  <button
                    type="button"
                    onClick={() => setRole(ROLES.USER)}
                    className={`btn btn-sm rounded-3 fw-semibold ${role === ROLES.USER ? 'btn-primary shadow-sm' : 'btn-light text-muted'}`}
                  >
                    <FaUser className="me-1" /> User
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole(ROLES.OWNER)}
                    className={`btn btn-sm rounded-3 fw-semibold ${role === ROLES.OWNER ? 'btn-success text-white shadow-sm' : 'btn-light text-muted'}`}
                  >
                    <FaUserTie className="me-1" /> PG Owner
                  </button>
                </div>
              </div>

              {/* Google OAuth Register */}
              <div className="mb-4 text-center">
                <p className="text-muted small mb-3">Sign up quickly using your Google Account as a {role === 'USER' ? 'Tenant' : 'PG Owner'}</p>
                <div className="d-flex justify-content-center">
                  <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                      try {
                        const user = await loginWithGoogle(credentialResponse.credential, role);
                        if (user.role === 'OWNER') navigate('/owner');
                        else navigate('/dashboard');
                      } catch (err) {
                        alert('Google sign up failed');
                      }
                    }}
                    onError={() => alert('Google sign up failed')}
                    theme="outline"
                    shape="pill"
                    text="signup_with"
                  />
                </div>
              </div>

              <div className="d-flex align-items-center mb-4">
                <hr className="flex-grow-1" />
                <span className="mx-3 text-muted small">OR SIGN UP WITH EMAIL</span>
                <hr className="flex-grow-1" />
              </div>

              <form onSubmit={handleRegisterSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark small">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted"><FaUser /></span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control bg-light border-start-0 py-2"
                      placeholder="e.g. Prayag Gohil"
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaEnvelope /></span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control bg-light border-start-0 py-2"
                        placeholder="name@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold text-dark small">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0 text-muted"><FaPhone /></span>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-control bg-light border-start-0 py-2"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark small">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted"><FaLock /></span>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-control bg-light border-start-0 py-2"
                      placeholder="Create password"
                      required
                    />
                  </div>
                </div>

                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    id="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="form-check-input"
                    required
                  />
                  <label className="form-check-label small text-muted" htmlFor="agreeTerms">
                    I agree to the <Link to="/terms" target="_blank" className="text-primary text-decoration-none fw-semibold">Terms of Service</Link> and <Link to="/privacy" target="_blank" className="text-primary text-decoration-none fw-semibold">Privacy Policy</Link>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 rounded-pill fw-bold mb-3 d-flex align-items-center justify-content-center gap-2">
                  <FaUserPlus /> Register as {role === ROLES.OWNER ? 'PG Owner' : role === ROLES.ADMIN ? 'Admin' : 'User'}
                </button>
              </form>

              <div className="text-center text-muted small mt-2">
                Already registered?{' '}
                <Link to="/login" className="fw-bold text-primary text-decoration-none">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
