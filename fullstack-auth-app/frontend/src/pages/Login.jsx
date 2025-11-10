import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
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
      const res = await api.post('/auth/login', form);
  login(res.data);
  navigate('/app');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-narrow fade-in">
      <div className="surface">
        <h2>Welcome back</h2>
        <p style={{color:'var(--text-secondary)', marginTop:'.5rem'}}>Log in to manage your 3D cards.</p>
        <form onSubmit={handleSubmit} style={{marginTop:'1.25rem'}} aria-label="Login form">
          <label className="sr-only" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required autoComplete="email" />
          <label className="sr-only" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required autoComplete="current-password" />
          <button type="submit" disabled={loading} aria-busy={loading}>{loading ? 'Signing in...' : 'Login'}</button>
          {error && <div className="error" role="alert" style={{marginTop:'0.5rem'}}>{error}</div>}
        </form>
        <p style={{marginTop:'1rem', color:'var(--text-secondary)'}}>New here? <Link to="/signup">Create an account</Link></p>
      </div>
    </div>
  );
};

export default Login;
