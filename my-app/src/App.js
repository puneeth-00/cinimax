import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { createGlobalStyle } from 'styled-components';
import Home from './pages/Home';
import Browse from './pages/Browse';
import MovieDetails from './pages/MovieDetails';
import Search from './pages/Search';
import Login from './pages/Login';
import Watchlist from './pages/Watchlist';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background-color: #111;
    color: white;
  }
`;

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check for user in localStorage on mount and when storage changes
    const checkUser = () => {
      const userString = localStorage.getItem('user');
      try {
        const userData = userString ? JSON.parse(userString) : null;
        setUser(userData);
      } catch (error) {
        setUser(null);
      }
    };

    // Check initially
    checkUser();

    // Listen for storage changes (when user logs in/out in same tab)
    const handleStorageChange = (e) => {
      if (e.key === 'user') {
        checkUser();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also check periodically in case of programmatic changes
    const interval = setInterval(checkUser, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <Router>
      <GlobalStyle />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/browse" element={user ? <Browse /> : <Navigate to="/login" />} />
        <Route path="/movie/:id" element={user ? <MovieDetails /> : <Navigate to="/login" />} />
        <Route path="/search" element={user ? <Search /> : <Navigate to="/login" />} />
        <Route path="/watchlist" element={user ? <Watchlist /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
