import React, { useState } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';
import leafLogo from './images/leaf.png';
import { useAuth } from './AuthContext';
import axios from 'axios';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/login', { email, password });
      login(response.data.token);
      navigate('/home');
    } catch (error) {
      setErrorMessage(error.response?.data?.msg || 'Login failed. Please try again.');
    }
  };

  const handleRegister = async () => {
    setErrorMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/register', { email, password });
      alert('Registration successful! Please log in with your new account.');
      // Optionally log the user in directly after successful registration
      // login(response.data.token);
      // navigate('/home');
    } catch (error) {
      setErrorMessage(error.response?.data?.msg || 'Registration failed. Please try again.');
    }
  };

  const handleGuestLogin = () => {
    // A simplified token for guests or an alternative method for guest access
    login('guest_token_12345'); 
    navigate('/home');
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <img src={leafLogo} alt="EcoCheck Logo" />
      </div>
      <h2>Welcome to EcoCheck</h2>
      <form onSubmit={handleLogin} className="auth-form">
        <div className="input-group">
          <label htmlFor="email">Email Address/Phone Number</label>
          <div className="input-field-container">
            <input
              id="email"
              type="email"
              placeholder="Enter your Email or Number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <div className="input-field-container">
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <button type="submit" className="login-button">Login
        </button>
      </form>
      <button className="register-button" onClick={handleRegister}>Register
      </button>
      <div className="divider">or</div>
      <button className="google-button" onClick={handleGuestLogin}>
        Continue with Google
      </button>
      <Link to="/home" className="guest-link" onClick={handleGuestLogin}>Continue as Guest</Link>
    </div>
  );
};

export default LoginPage;