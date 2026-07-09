import React, { useState } from 'react';

const Dashboard = ({ students }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Database', description: 'Create ERD diagrams', priority: 'High', dueDate: '2026-07-12', completed: false },
    { id: 2, title: 'Setup Authentication', description: 'Implement JWT login', priority: 'Medium', dueDate: '2026-07-14', completed: true }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Waaxyaha oo xogta ardayda ka dhex akhrinaya props-ka imaanaya App.jsx
  const departments = [
    { id: 1, name: 'Computer Science', count: students ? students.filter(s => s.department === 'Computer Science').length : 0, percentage: 35 },
    { id: 2, name: 'Electrical Engineering', count: students ? students.filter(s => s.department === 'Electrical Engineering').length : 0, percentage: 40 },
    { id: 3, name: 'Business Administration', count: students ? students.filter(s => s.department === 'Business Administration').length : 0, percentage: 65 },
    { id: 4, name: 'Biotechnology', count: students ? students.filter(s => s.department === 'Biotechnology').length : 0, percentage: 25 },
    { id: 5, name: 'Civil Engineering', count: students ? students.filter(s => s.department === 'Civil Engineering').length : 0, percentage: 30 }
  ];

  const styles = {
    container: { background: '#090714', minHeight: '100vh', padding: '40px 20px', color: '#fff', fontFamily: 'sans-serif' },
    wrapper: { maxWidth: '1000px', margin: '0 auto' },
    headerCard: { background: '#120f24', padding: '20px', borderRadius: '12px', marginBottom: '30px', borderLeft: '5px solid #8a4fff' },
    searchBar: { width: '100%', padding: '12px', background: '#120f24', border: '1px solid #8a4fff', borderRadius: '8px', color: '#fff', marginBottom: '30px', boxSizing: 'border-box' },
    gridTop: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '35px' },
    cardTop: { background: '#120f24', padding: '15px', borderRadius: '10px', border: '1px solid #1f1b40' },
    progressBarBg: { width: '100%', height: '6px', background: '#1a1635', borderRadius: '4px', marginTop: '10px', overflow: 'hidden' },
    progressBarFill: (percentage) => ({ width: `${percentage}%`, height: '100%', background: 'linear-gradient(90deg, #8a4fff 0%, #a855f7 100%)' }),
    taskCard: (completed) => ({ background: '#120f24', padding: '20px', borderRadius: '12px', border: completed ? '1px solid #10b981' : '1px solid #1f1b40', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' })
  };

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* HEADER */}
        <div style={styles.headerCard}>
          <h2 style={{ margin: 0, fontSize: '24px' }}>Task Management Dashboard</h2>
        </div>

        {/* 1. SEARCH BAR */}
        <input type="text" placeholder="🔍 Search tasks..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchBar} />

        {/* 2. ACADEMIC DEPARTMENTS OVERVIEW */}
        <div style={styles.gridTop}>
          {departments.map((dept) => (
            <div key={dept.id} style={styles.cardTop}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ fontWeight: 'bold' }}>{dept.name}</span>
                <span style={{ color: '#a855f7', fontWeight: 'bold' }}>{dept.count} {dept.count === 1 ? 'student' : 'students'}</span>
              </div>
              <div style={styles.progressBarBg}>
                <div style={styles.progressBarFill(dept.percentage)}></div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. LIISKA TASKS-KA */}
        {filteredTasks.map(task => (
          <div key={task.id} style={styles.taskCard(task.completed)}>
            <div>
              <h4 style={{ margin: 0 }}>{task.title}</h4>
              <p style={{ margin: '5px 0', color: '#9ca3af' }}>{task.description}</p>
              <small style={{ color: '#6b7280' }}>📅 Deadline: {task.dueDate} | 🌟 {task.priority}</small>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Dashboard;