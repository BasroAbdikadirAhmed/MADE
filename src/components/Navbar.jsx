import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const styles = {
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      background: '#0d0b21',
      borderBottom: '1px solid #1f1b40',
      color: '#fff',
      fontFamily: 'sans-serif'
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoBadge: {
      background: '#8a4fff',
      color: '#fff',
      padding: '8px 14px',
      borderRadius: '8px',
      fontWeight: 'bold',
      fontSize: '18px',
      boxShadow: '0 0 10px rgba(138, 79, 255, 0.4)'
    },
    logoText: {
      fontSize: '20px',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #a855f7, #ec4899)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    menuSection: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center'
    },
    link: (isActive) => ({
      color: isActive ? '#fff' : '#9ca3af',
      textDecoration: 'none',
      fontWeight: '600',
      padding: '8px 16px',
      borderRadius: '20px',
      background: isActive ? '#251b4f' : 'transparent',
      border: isActive ? '1px solid #4c1d95' : 'none',
      transition: 'all 0.3s'
    }),
    userBadge: {
      background: '#4f46e5',
      color: '#fff',
      width: '35px',
      height: '35px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold'
    },
    logoutBtn: {
      background: '#ef4444',
      color: '#fff',
      border: 'none',
      padding: '6px 12px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: 'bold'
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logoSection}>
        {/* Halkan xarafka koofiyada ah ayaa iska beddelaya hadba qofka soo gala */}
        <div style={styles.logoBadge}>{user ? user.username.charAt(0).toUpperCase() : 'T'}</div>
        <span style={styles.logoText}>Task Management System</span>
      </div>

      <div style={styles.menuSection}>
        {user ? (
          <>
            <Link to="/" style={styles.link(location.pathname === '/')}>Dashboard</Link>
            <Link to="/students" style={styles.link(location.pathname === '/students')}>Students</Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '10px' }}>
              <div style={styles.userBadge}>{user.username.charAt(0).toUpperCase()}</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{user.username}</span>
                <span style={{ fontSize: '11px', color: '#a855f7', fontWeight: 'bold' }}>{user.role.toUpperCase()}</span>
              </div>
            </div>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link(location.pathname === '/login')}>Login</Link>
            <Link to="/register" style={styles.link(location.pathname === '/register')}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;