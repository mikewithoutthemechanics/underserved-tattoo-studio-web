import { useState } from 'react';
import { supabase, signInWithGoogle } from '../supabase';
import './Landing.css';

export const Landing = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email');
      return;
    }
    
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });
    
    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Check your email for a magic link!');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    await signInWithGoogle();
    setLoading(false);
  };

  return (
    <div className="landing">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">INKTIDE</h1>
          <button onClick={handleGoogleLogin} className="nav-login-btn" disabled={loading}>
            Login with Google
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2 className="hero-title">
            Your Studio, Simplified
          </h2>
          <p className="hero-subtitle">
            Booking, deposits, and digital consent forms designed for tattoo artists
          </p>
          <div className="hero-cta">
            <input
              type="email"
              placeholder="Enter studio email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email-input"
              disabled={loading}
            />
            <button className="cta-button" onClick={handleSignup} disabled={loading}>
              {loading ? '...' : 'Get Started'}
            </button>
            <button className="google-btn" onClick={handleGoogleLogin} disabled={loading}>
              Continue with Google
            </button>
          </div>
          {message && <p className="signup-message">{message}</p>}
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <h3>Artist Scheduling</h3>
            <p>Multi-artist calendar with real-time availability</p>
          </div>
          <div className="feature-card">
            <h3>Deposit Tracking</h3>
            <p>Automatic 40% deposit collection on bookings</p>
          </div>
          <div className="feature-card">
            <h3>Digital Consent</h3>
            <p>Health forms and signatures on your phone</p>
          </div>
        </div>
      </section>

      <section className="pricing">
        <div className="pricing-content">
          <h2>Pricing That Fits</h2>
          <div className="price-cards">
            <div className="price-card">
              <h3>Solo Artist</h3>
              <span className="price">$29</span>
              <span className="period">/month</span>
            </div>
            <div className="price-card featured">
              <h3>Small Studio</h3>
              <span className="price">$49</span>
              <span className="period">/month</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>InkTide &copy; 2026 - For artists, by artists</p>
      </footer>
    </div>
  );
};