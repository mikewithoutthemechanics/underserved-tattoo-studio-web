import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const waitlist = JSON.parse(localStorage.getItem('waitlist') || '[]');
    const existingUser = waitlist.find((u: any) => u.email === email);
    
    if (existingUser) {
      localStorage.setItem('currentUser', JSON.stringify({ email, role: 'artist' }));
      navigate('/dashboard');
    } else {
      setError('Email not found. Please sign up first.');
    }
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="logo" onClick={handleLogoClick}>INKTIDE</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Studio Login</h2>
          <input
            type="email"
            placeholder="Studio email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Enter</button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
};