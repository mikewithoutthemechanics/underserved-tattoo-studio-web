import { Link } from 'react-router-dom';
import './Admin.css';

export const Admin = () => {
  return (
    <div className="admin">
      <header className="admin-header">
        <h1>InkTide Admin</h1>
      </header>
      <div className="admin-content">
        <h2>Artist Management</h2>
        <p>Configure artists, pricing, and studio settings</p>
        <Link to="/dashboard" className="back-link">Back to Dashboard</Link>
      </div>
    </div>
  );
};