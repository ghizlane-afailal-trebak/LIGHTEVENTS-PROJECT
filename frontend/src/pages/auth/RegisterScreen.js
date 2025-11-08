import React, { useState } from 'react';
import axios from './axios';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password_confirmation, setPasswordConfirmation] = useState('');
  const [role, setRole] = useState('user'); // Valeur par défaut
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:8000/api/register', {
        name,
        email,
        password,
        password_confirmation,
        role, // Ajouter le rôle dans les données envoyées
      });

      setName('');
      setEmail('');
      setPassword('');
      setPasswordConfirmation('');
      setLoading(false);

      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      // Rediriger en fonction du rôle
      if (response.data.user && response.data.user.role === 'admin') {
        window.location.href = '/admin/dashboard';
      } else if (response.data.user && response.data.user.role === 'prestataire') {
        window.location.href = '/prestataire/dashboard/3';
      } else {
        window.location.href = '/profile';
      }
    } catch (err) {
      setLoading(false);
      setError('An error occurred, please try again.');
    }
  };

  return (
    <div className="register-page-container">
      <h2 className="register-page-title">Register</h2>
      <form className="register-page-form" onSubmit={handleRegister}>
        <div className="register-page-input-group">
          <label className="register-page-label">Name:</label>
          <input
            className="register-page-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="register-page-input-group">
          <label className="register-page-label">Email:</label>
          <input
            className="register-page-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="register-page-input-group">
          <label className="register-page-label">Password:</label>
          <input
            className="register-page-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <div className="register-page-input-group">
          <label className="register-page-label">Confirm Password:</label>
          <input
            className="register-page-input"
            type="password"
            value={password_confirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            required
          />
        </div>
        
       
        
        {error && <p className="register-page-error">{error}</p>}
        <button className="register-page-button" type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default Register;