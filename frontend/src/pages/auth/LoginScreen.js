import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from './axios';
import './Login.css';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/login', {
        email,
        password,
      });

      localStorage.setItem('token', response.data.token);
      
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      setLoading(false);
      
      // Gestion de la redirection
      const redirectTo = location.state?.redirectTo || '/profile';
      const openCustomizeModal = location.state?.openCustomizeModal || false;

      // Redirection basée sur le rôle
      if (response.data.user?.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (response.data.user?.role === 'prestataire') {
        navigate(`/prestataire/dashboard/${response.data.user.id}`, { replace: true });
      } else {
        navigate(redirectTo, { 
          replace: true,
          state: { openCustomizeModal } 
        });
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div className="login-page-container">
      <h2 className="login-page-title">Login</h2>
      
      {location.state?.message && (
        <div className="login-page-message">
          {location.state.message}
        </div>
      )}

      <form className="login-page-form" onSubmit={handleLogin}>
        <div className="login-page-input-group">
          <label className="login-page-label">Email:</label>
          <input
            className="login-page-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="login-page-input-group">
          <label className="login-page-label">Password:</label>
          <input
            className="login-page-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="login-page-forgot-link">
            <a href="/forgot-password">Mot de passe oublié ?</a>
          </div>
        </div>
        {error && <p className="login-page-error">{error}</p>}
        <button 
          className="login-page-button" 
          type="submit" 
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="login-page-register-link">
        Pas encore de compte ? <a href="/register">S'inscrire</a>
      </div>
    </div>
  );
};

export default LoginScreen;