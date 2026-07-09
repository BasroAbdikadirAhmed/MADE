import React, { useState } from 'react';

const Students = ({ students, setStudents }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [phone, setPhone] = useState('');

  const styles = {
    container: { background: '#090714', minHeight: '100vh', padding: '40px 20px', color: '#fff', fontFamily: 'sans-serif' },
    wrapper: { maxWidth: '1000px', margin: '0 auto' },
    form: { background: '#120f24', padding: '25px', borderRadius: '12px', marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { width: '100%', padding: '10px', background: '#1a1635', border: '1px solid #3730a3', borderRadius: '6px', color: '#fff' },
    btnPrimary: { background: '#8a4fff', color: '#fff', padding: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
  };

  const handleRegisterStudent = (e) => {
    e.preventDefault();
    if (!name || !email) return alert('Geli magaca iyo emailka!');
    setStudents([...students, { id: Date.now(), name, email, department, phone }]);
    setName(''); setEmail(''); setPhone('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* Form-ka Diwaangelinta Kaliya */}
        <form onSubmit={handleRegisterStudent} style={styles.form}>
          <h3 style={{ color: '#a855f7' }}>🎓 Register New Student</h3>
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
          <select value={department} onChange={(e) => setDepartment(e.target.value)} style={styles.input}>
            <option value="Computer Science">Computer Science</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Business Administration">Business Administration</option>
            <option value="Biotechnology">Biotechnology</option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>
          <button type="submit" style={styles.btnPrimary}>Register Student</button>
        </form>

      </div>
    </div>
  );
};

export default Students;