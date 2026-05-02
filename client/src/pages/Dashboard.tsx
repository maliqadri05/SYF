import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

interface UserProfile {
  firstName: string;
  lastName: string;
  bio: string | null;
  location: string | null;
  contactNumber: string | null;
  hourlyRate: number | null;
  user: { email: string; role: string };
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    API.get('/profiles/')
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(() => {
        // No profile yet — that's OK
        setLoading(false);
      });
  }, [navigate]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
        Your <span className="gradient-text">Dashboard</span>
      </h2>
      
      <div className="glass-panel">
        <h3 style={{ marginBottom: '1rem' }}>Profile Overview</h3>
        {profile ? (
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              <strong>{profile.firstName} {profile.lastName}</strong>
              <span style={{ marginLeft: '0.75rem', padding: '0.2rem 0.6rem', background: 'rgba(99,102,241,0.2)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--primary-color)' }}>
                {profile.user.role}
              </span>
            </p>
            {profile.bio && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{profile.bio}</p>}
            {profile.location && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>📍 {profile.location}</p>}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            You haven't set up your profile yet. Add your details to get started!
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ marginBottom: '0.5rem' }}>Update Profile</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Add details to attract more clients.</p>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Edit Profile</button>
          </div>
          
          <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
            <h4 style={{ marginBottom: '0.5rem' }}>Portfolio</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Showcase your best work.</p>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Manage Portfolio</button>
          </div>
        </div>
        
        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <button 
            className="btn" 
            style={{ border: '1px solid var(--primary-color)', color: 'var(--primary-color)', background: 'transparent' }}
            onClick={() => {
              localStorage.removeItem('token');
              window.dispatchEvent(new Event('auth-change'));
              navigate('/');
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
