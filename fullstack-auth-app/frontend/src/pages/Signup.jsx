import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', form);
  login(res.data);
  navigate('/app');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>Create your account</h2>
        <p style={{color:'var(--text-secondary)', marginTop:'.5rem'}}>Join to build beautiful 3D business cards.</p>
        <form onSubmit={handleSubmit} style={{marginTop:'1.25rem'}} aria-label="Signup form">
          <label className="sr-only" htmlFor="name">Name</label>
          <input id="name" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />

          <label className="sr-only" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />

          <label className="sr-only" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

          <button type="submit" disabled={loading} aria-busy={loading} aria-disabled={loading}>{loading ? 'Creating...' : 'Sign Up'}</button>
          {error && <div className="error" role="alert" style={{marginTop:'0.5rem'}}>{error}</div>}
        </form>
        <p style={{marginTop:'1rem', color:'var(--text-secondary)'}}>Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
};

export default Signup;
