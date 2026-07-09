import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';

function App() {
  // Xogta ardayda halkan ayaa la dhigay si Dashboard-ku u xisaabiyo tirada dadka
  const [students, setStudents] = useState([
    { id: 1, name: 'Axmed Maxamed', email: 'axmed@gmail.com', department: 'Computer Science', phone: '615123456' },
    { id: 2, name: 'Faadumo Cali', email: 'faadumo@gmail.com', department: 'Business Administration', phone: '615987654' }
  ]);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route 
            path="/" 
            element={
              <PrivateRoute>
                <Dashboard students={students} />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/students" 
            element={
              <PrivateRoute>
                <Students students={students} setStudents={setStudents} />
              </PrivateRoute>
            } 
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;