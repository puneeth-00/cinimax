import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 50px;
  z-index: 1000;
`;

const Logo = styled(Link)`
  font-size: 2rem;
  font-weight: bold;
  color: #e50914;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  &:hover {
    color: #e50914;
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e50914, #f40612);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.2);
  transition: all 0.2s ease;

  &:hover {
    border-color: #e50914;
    transform: scale(1.05);
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background-color: rgba(0, 0, 0, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 20px;
  min-width: 250px;
  z-index: 1000;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  display: ${props => props.show ? 'block' : 'none'};
`;

const UserInfo = styled.div`
  text-align: center;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const UserName = styled.h3`
  color: white;
  margin: 0 0 5px 0;
  font-size: 1.1rem;
`;

const UserEmail = styled.p`
  color: #ccc;
  margin: 0;
  font-size: 0.9rem;
`;

const MenuItem = styled.button`
  width: 100%;
  background: none;
  border: none;
  color: white;
  padding: 10px 0;
  text-align: left;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(229, 9, 20, 0.1);
    color: #e50914;
  }

  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const userString = localStorage.getItem('user');
    if (userString) {
      try {
        const userData = JSON.parse(userString);
        setUser(userData);
      } catch (error) {
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.user-menu')) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const closeDropdown = () => {
    setShowDropdown(false);
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  return (
    <HeaderContainer>
      <Logo to="/">Cinimax 🎥</Logo>
      <Nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/browse">Browse</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/watchlist">My List</NavLink>
      </Nav>
      <UserMenu className="user-menu">
        <div style={{ position: 'relative' }}>
          <Avatar onClick={toggleDropdown} title={user?.name || 'User'}>
            {getUserInitials(user?.name)}
          </Avatar>
          <DropdownMenu show={showDropdown}>
            <UserInfo>
              <UserName>{user?.name || 'User'}</UserName>
              <UserEmail>{user?.email || ''}</UserEmail>
            </UserInfo>
            <MenuItem onClick={() => { navigate('/watchlist'); closeDropdown(); }}>
              My List
            </MenuItem>
            <MenuItem onClick={() => { navigate('/search'); closeDropdown(); }}>
              Search Movies
            </MenuItem>
            <MenuItem onClick={() => { handleLogout(); closeDropdown(); }}>
              Sign Out
            </MenuItem>
          </DropdownMenu>
        </div>
      </UserMenu>
    </HeaderContainer>
  );
};

export default Header;