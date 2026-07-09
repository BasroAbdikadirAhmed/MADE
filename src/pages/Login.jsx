import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password!');
      return;
    }

    try {
      loginUser(email, password);
      navigate('/'); 
    } catch (err) {
      setError(err.message);
    }
  };

  const styles = {
    container: {
      background: 'radial-gradient(circle at center, #110e2e 0%, #090714 100%)', 
      minHeight: 'calc(100vh - 70px)', 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      color: '#fff',
      padding: '20px'
    },
    card: {
      background: 'rgba(18, 15, 36, 0.85)', 
      backdropFilter: 'blur(10px)',
      padding: '45px 40px',
      borderRadius: '20px',
      border: '1px solid #2d2456',
      width: '100%',
      maxWidth: '420px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.5), 0 0 30px rgba(138, 79, 255, 0.15)',
      boxSizing: 'border-box',
      transition: 'transform 0.3s ease'
    },
    title: {
      margin: '0 0 8px 0',
      fontSize: '28px',
      textAlign: 'center',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #fff 30%, #a855f7 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: '0.5px'
    },
    subtitle: {
      color: '#9ca3af',
      textAlign: 'center',
      fontSize: '14px',
      marginBottom: '30px',
      lineHeight: '1.5'
    },
    inputGroup: {
      marginBottom: '22px',
      position: 'relative'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#a855f7',
      fontSize: '13px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    input: {
      width: '100%',
      padding: '14px 16px',
      background: '#161233',
      border: '1px solid #2d2752',
      borderRadius: '10px',
      color: '#fff',
      fontSize: '15px',
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'all 0.3s ease',
    },
    // Fiiro gaar ah: Saamaynta focus-ka waxaan ku xallinnay qaab inline ah oo firfircoon xagga hoose
    btnSubmit: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(90deg, #22c55e 0%, #16a34a 100%)', 
      color: '#fff',
      border: 'none',
      borderRadius: '10px',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '16px',
      marginTop: '15px',
      boxShadow: '0 4px 15px rgba(34, 197, 94, 0.35)',
      transition: 'all 0.3s ease',
      letterSpacing: '0.5px'
    },
    footerText: {
      textAlign: 'center',
      fontSize: '14px',
      color: '#9ca3af',
      marginTop: '25px'
    },
    link: {
      color: '#a855f7', 
      textDecoration: 'none',
      fontWeight: 'bold',
      transition: 'color 0.2s ease'
    },
    error: {
      color: '#ef4444',
      background: 'rgba(45, 21, 32, 0.6)',
      border: '1px solid rgba(239, 68, 68, 0.2)',
      padding: '12px',
      borderRadius: '10px',
      fontSize: '14px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '500'
    }
  };

  // State-ka lagula soconayo xogta focus-ka inputs-ka si loogu sameeyo Glow ifaya
  const [focusEmail, setFocusEmail] = useState(false);
  const [focusPassword, setFocusPassword] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Please enter your credentials to access your dashboard.</p>
        
        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              onFocus={() => setFocusEmail(true)}
              onBlur={() => setFocusEmail(false)}
              style={{
                ...styles.input,
                borderColor: focusEmail ? '#8a4fff' : '#2d2752',
                boxShadow: focusEmail ? '0 0 12px rgba(138, 79, 255, 0.35)' : 'none',
                background: focusEmail ? '#1a153b' : '#161233'
              }} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              onFocus={() => setFocusPassword(true)}
              onBlur={() => setFocusPassword(false)}
              style={{
                ...styles.input,
                borderColor: focusPassword ? '#8a4fff' : '#2d2752',
                boxShadow: focusPassword ? '0 0 12px rgba(138, 79, 255, 0.35)' : 'none',
                background: focusPassword ? '#1a153b' : '#161233'
              }} 
            />
          </div>

          <button 
            type="submit" 
            style={styles.btnSubmit}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(34, 197, 94, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(34, 197, 94, 0.35)';
            }}
          >
            Sign In to Dashboard
          </button>
        </form>

        <p style={styles.footerText}>
          New to the platform? <Link to="/register" style={styles.link} onMouseEnter={(e) => e.target.style.color = '#c084fc'} onMouseLeave={(e) => e.target.style.color = '#a855f7'}>Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;