import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hubi haddii qof hore u login ahaa uu jiro
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
    setLoading(false);
  }, []);

  // 1. Register Function
  const registerUser = (email, password, username) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(u => u.email === email);
    
    if (userExists) {
      throw new Error('Email-kan hore ayaa loo isticmaalay!');
    }

    const newUser = { id: Date.now(), username, email, password, role: 'User' };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  };

  // 2. Login Function
  const loginUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error('Email ama Password khaldan!');
    }

    // Abuur mock token ah (Fake JWT)
    const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken123";
    localStorage.setItem('token', mockToken);
    localStorage.setItem('currentUser', JSON.stringify(foundUser));
    
    setUser(foundUser);
  };

  // 3. Logout Function
  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, registerUser, logoutUser, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};