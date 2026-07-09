import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { registerUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !email || !password) {
      setError('Please fill in all empty fields!');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }

    try {
      registerUser(email, password, username);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  const styles = {
    container: {
      background: '#090714',
      minHeight: 'calc(100vh - 70px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'sans-serif',
      color: '#fff',
      padding: '20px'
    },
    card: {
      background: '#120f24',
      padding: '40px',
      borderRadius: '16px',
      border: '1px solid #1f1b40',
      width: '100%',
      maxWidth: '400px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      boxSizing: 'border-box'
    },
    title: {
      margin: '0 0 10px 0',
      fontSize: '26px',
      textAlign: 'center',
      fontWeight: 'bold'
    },
    subtitle: {
      color: '#9ca3af',
      textAlign: 'center',
      fontSize: '14px',
      marginBottom: '25px'
    },
    inputGroup: {
      marginBottom: '18px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#9ca3af',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '12px',
      background: '#1a1635',
      border: '1px solid #2d2752',
      borderRadius: '8px',
      color: '#fff',
      fontSize: '15px',
      boxSizing: 'border-box',
      outline: 'none'
    },
    btnSubmit: {
      width: '100%',
      padding: '12px',
      background: '#8a4fff', 
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '16px',
      marginTop: '10px',
      boxShadow: '0 4px 12px rgba(138, 79, 255, 0.3)'
    },
    footerText: {
      textAlign: 'center',
      fontSize: '14px',
      color: '#9ca3af',
      marginTop: '20px'
    },
    link: {
      color: '#a855f7',
      textDecoration: 'none',
      fontWeight: 'bold'
    },
    error: {
      color: '#ef4444',
      background: '#2d1520',
      padding: '10px',
      borderRadius: '8px',
      fontSize: '14px',
      marginBottom: '15px',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Sign up to start managing your tasks dynamically.</p>
        
        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input 
              type="text" 
              placeholder="Enter your username..." 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email..." 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="Create a strong password..." 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              style={styles.input} 
            />
          </div>

          <button type="submit" style={styles.btnSubmit}>Register</button>
        </form>

        <p style={styles.footerText}>
          Already have an account? <Link to="/login" style={styles.link}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;