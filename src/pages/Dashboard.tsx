import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, signOut } from '../supabase';
import './Dashboard.css';

interface Booking {
  id: string;
  date: string;
  artist: string;
  customer: string;
  hours: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
}

export const Dashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showNewBooking, setShowNewBooking] = useState(false);
  const [newBooking, setNewBooking] = useState({
    date: '',
    artist: '',
    customer: '',
    hours: 2
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*')
        .order('date', { ascending: true });
      
      if (data) setBookings(data);
    };
    
    fetchBookings();
  }, []);

  const createBooking = async () => {
    setLoading(true);
    
    const { data } = await supabase
      .from('bookings')
      .insert([{
        date: newBooking.date,
        artist: newBooking.artist,
        customer: newBooking.customer,
        hours: newBooking.hours,
        status: 'pending'
      }])
      .select();

    if (data) {
      setBookings([...bookings, data[0]]);
    }
    setLoading(false);
    setShowNewBooking(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="logo">INKTIDE</h1>
          <nav><button onClick={handleLogout} className="logout-btn">Logout</button></nav>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="sidebar">
          <ul>
            <li><a href="#" className="active">Bookings</a></li>
            <li><a href="#">Artists</a></li>
            <li><a href="#">Consent Forms</a></li>
            <li><a href="#">Portfolio</a></li>
          </ul>
        </aside>

        <main className="main-content">
          <div className="main-header">
            <h2>Upcoming Appointments</h2>
            <button className="new-booking-btn" onClick={() => setShowNewBooking(true)}>
              + New Booking
            </button>
          </div>
          
          <div className="bookings-grid">
            {bookings.length === 0 ? (
              <p className="no-bookings">No appointments yet. Click "New Booking" to create one.</p>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-date">{booking.date}</div>
                  <div className="booking-artist">{booking.artist}</div>
                  <div className="booking-customer">{booking.customer}</div>
                  <div className="booking-hours">{booking.hours}h</div>
                  <div className={`booking-status ${booking.status}`}>{booking.status}</div>
                </div>
              ))
            )}
          </div>

          {showNewBooking && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>New Appointment</h3>
                <input
                  type="date"
                  value={newBooking.date}
                  onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Artist name"
                  value={newBooking.artist}
                  onChange={(e) => setNewBooking({ ...newBooking, artist: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Customer name"
                  value={newBooking.customer}
                  onChange={(e) => setNewBooking({ ...newBooking, customer: e.target.value })}
                />
                <input
                  type="number"
                  min="0.5"
                  max="8"
                  step="0.5"
                  value={newBooking.hours}
                  onChange={(e) => setNewBooking({ ...newBooking, hours: parseFloat(e.target.value) })}
                />
                <div className="modal-actions">
                  <button onClick={createBooking} disabled={loading}>Create</button>
                  <button onClick={() => setShowNewBooking(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};