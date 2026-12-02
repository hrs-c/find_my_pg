import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../constants';
import { FaBuilding, FaUser, FaUserTie, FaUserShield, FaLock, FaEnvelope, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {
  const navigate = useNavigate();
  const { currentUser, login, loginWithGoogle } = useAuth();

  React.useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'OWNER') navigate('/owner');
      else if (currentUser.role === 'ADMIN') navigate('/admin');
      else navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const [selectedRole, setSelectedRole] = useState(ROLES.USER);
  const [email, setEmail] = useState('prayag.gohil@example.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const result = await login(email, password, selectedRole);
    if (result.success) {
      if (selectedRole === ROLES.OWNER) {
        navigate('/owner');
      } else if (selectedRole === ROLES.ADMIN) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setErrorMsg('Invalid login credentials');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email first.");
      return;
    }
    try {
      const res = await apiClient.post('/auth/forgot-password', { email });
      alert(res.data.message);
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Failed to reset password"));
    }
  };

  const setQuickDemo = (role) => {
    setSelectedRole(role);
    setShowPassword(false);
    if (role === ROLES.USER) setEmail('prayag.gohil@example.com');
    if (role === ROLES.OWNER) setEmail('rajesh.sharma@findmypg.com');
    if (role === ROLES.ADMIN) setEmail('admin@findmypg.com');
  };

  return (
    <div className="login-page bg-light py-5 min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card custom-card border-0 shadow-lg rounded-4 overflow-hidden bg-white p-4 p-md-5">
              <div className="text-center mb-4">
                <Link to="/" className="d-inline-flex align-items-center gap-2 fw-extrabold fs-3 text-primary text-decoration-none mb-2">
                  <FaBuilding className="text-primary" /> FindMy<span className="text-secondary">PG</span>
                </Link>
                <h4 className="fw-bold text-dark">Welcome Back</h4>
                <p className="text-muted small">Sign in to manage your bookings, wishlist & dashboard</p>
              </div>

              {/* Role Selection Switcher */}
              <div className="btn-group w-100 mb-4 bg-light p-1 rounded-3">
                <button
                  onClick={() => setQuickDemo(ROLES.USER)}
                  className={`btn btn-sm rounded-3 fw-semibold ${selectedRole === ROLES.USER ? 'btn-primary shadow-sm' : 'btn-light text-muted'}`}
                >
                  <FaUser className="me-1" /> User
                </button>
                <button
                  onClick={() => setQuickDemo(ROLES.OWNER)}
                  className={`btn btn-sm rounded-3 fw-semibold ${selectedRole === ROLES.OWNER ? 'btn-success text-white shadow-sm' : 'btn-light text-muted'}`}
                >
                  <FaUserTie className="me-1" /> Owner
                </button>
                <button
                  onClick={() => setQuickDemo(ROLES.ADMIN)}
                  className={`btn btn-sm rounded-3 fw-semibold ${selectedRole === ROLES.ADMIN ? 'btn-warning text-dark shadow-sm' : 'btn-light text-muted'}`}
                >
                  <FaUserShield className="me-1" /> Admin
                </button>
              </div>

              {errorMsg && <div className="alert alert-danger p-2 small text-center">{errorMsg}</div>}

              {/* Google OAuth Login */}
              {selectedRole !== ROLES.ADMIN && (
                <>
                  <div className="mb-4 d-flex justify-content-center">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                        try {
                          const user = await loginWithGoogle(credentialResponse.credential, selectedRole);
                          if (user.role === 'OWNER') navigate('/owner');
                          else navigate('/dashboard');
                        } catch (err) {
                          setErrorMsg('Google sign in failed');
                        }
                      }}
                      onError={() => setErrorMsg('Google sign in failed')}
                      useOneTap
                      theme="outline"
                      shape="pill"
                      text="signin_with"
                    />
                  </div>

                  <div className="d-flex align-items-center mb-4">
                    <hr className="flex-grow-1" />
                    <span className="mx-3 text-muted small">OR SIGN IN WITH EMAIL</span>
                    <hr className="flex-grow-1" />
                  </div>
                </>
              )}

              <form onSubmit={handleLoginSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark small">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted"><FaEnvelope /></span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-control bg-light border-start-0 py-2"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <label className="form-label fw-semibold text-dark small mb-0">Password</label>
                    {selectedRole !== ROLES.ADMIN && (
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="btn btn-link p-0 extra-small text-decoration-none text-primary border-0"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0 text-muted"><FaLock /></span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-control bg-light border-start-0 border-end-0 py-2"
                      placeholder="Enter password"
                      required
                    />
                    <button
                      type="button"
                      className="input-group-text bg-light border-start-0 text-muted cursor-pointer"
                      onClick={() => setShowPassword(!showPassword)}
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <div className="form-check mb-4">
                  <input type="checkbox" className="form-check-input" id="rememberMe" defaultChecked />
                  <label className="form-check-label small text-muted" htmlFor="rememberMe">Remember me on this device</label>
                </div>

                <button type="submit" className="btn btn-primary gradient-btn w-100 py-2 rounded-pill fw-bold mb-3 d-flex align-items-center justify-content-center gap-2">
                  <span>Sign In to {selectedRole} Account</span>
                  <FaArrowRight />
                </button>
              </form>

              {selectedRole !== ROLES.ADMIN && (
                <div className="text-center text-muted small mt-2">
                  Don't have an account?{' '}
                  <Link to={`/register?role=${selectedRole}`} className="fw-bold text-primary text-decoration-none">
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
