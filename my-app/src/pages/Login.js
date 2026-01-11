import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const LoginContainer = styled.div`
  background: linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.7)),
    url('https://assets.nflxext.com/ffe/siteui/vlv3/00103100-5b45-4d4f-af32-342649f1bda5/64774cd8-5c3a-4823-a0bb-1610d6971bd4/US-en-20230821-popsignuptwoweeks-perspective_alpha_website_large.jpg');
  background-size: cover;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Form = styled.form`
  background-color: rgba(0, 0, 0, 0.8);
  padding: 60px;
  border-radius: 10px;
  width: 400px;
  color: white;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 20px;
  font-size: 2rem;
`;

const Subtitle = styled.p`
  text-align: center;
  margin-bottom: 20px;
  color: #ccc;
  font-size: 0.9rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  margin-bottom: 20px;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
`;

const Button = styled.button`
  width: 100%;
  padding: 15px;
  background-color: #e50914;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;

  &:hover {
    background-color: #f40612;
  }
`;

const SwitchText = styled.p`
  text-align: center;
  margin-top: 20px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userString = localStorage.getItem('user');
    if (userString) {
      try {
        const user = JSON.parse(userString);
        if (user && user.isAuthenticated) {
          navigate('/');
        }
      } catch (error) {
        // Invalid user data, stay on login page
      }
    }
  }, [navigate]);

  const handleModeSwitch = () => {
    setIsSignUp(!isSignUp);
    setEmail('');
    setPassword('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      // For demo purposes, accept any email/password for sign up
      const userData = {
        email: email,
        id: Date.now().toString(),
        name: email.split('@')[0], // Use part before @ as name
        isAuthenticated: true
      };
      localStorage.setItem('user', JSON.stringify(userData));
      console.log("Sign Up successful:", userData);
      navigate("/");
    } else {
      // For demo purposes, accept any email/password for sign in
      const userData = {
        email: email,
        id: Date.now().toString(),
        name: email.split('@')[0], // Use part before @ as name
        isAuthenticated: true
      };
      localStorage.setItem('user', JSON.stringify(userData));
      console.log("Sign In successful:", userData);
      navigate("/");
    }
  };

  return (
    <LoginContainer>
      <Form onSubmit={handleSubmit}>
        <Title>{isSignUp ? 'Sign Up' : 'Sign In'}</Title>

        <Subtitle>
          {isSignUp
            ? 'Create your account to start watching'
            : 'Enter your email and password to continue'}
        </Subtitle>

        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </Button>

        <SwitchText onClick={handleModeSwitch}>
          {isSignUp
            ? 'Already have an account? Sign In'
            : "Don't have an account? Sign Up"}
        </SwitchText>
      </Form>
    </LoginContainer>
  );
};

export default Login;
