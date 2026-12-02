import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    role: 'donor',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }

      alert('Account created successfully! Please log in.');
      setFormData({ name: '', phone: '', role: 'donor', email: '', password: '' });
      onSwitchToLogin();
    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="icon-row">
            <UserPlus size={22} />
            Create Account
          </h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="pastel-input"
            type="text"
            name="name"
            placeholder="Full Name or Organization"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            className="pastel-input"
            type="tel"
            name="phone"
            placeholder="Phone Number (e.g. 9812345678)"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            className="pastel-input"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="donor">I want to Donate Food (Donor)</option>
            <option value="recipient">I want to Find Food (Recipient / NGO)</option>
          </select>

          <input
            className="pastel-input"
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            className="pastel-input"
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="btn-peach"
            style={{ justifyContent: 'center' }}
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <div className="auth-switch">
          Already have an account?
          <button type="button" onClick={onSwitchToLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}