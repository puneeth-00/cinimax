import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Row from '../components/Row';
import { mockMovies } from '../services/tmdb';

const BrowseContainer = styled.div`
  background-color: #111;
  min-height: 100vh;
  color: white;
  padding-top: 70px;
`;

const Title = styled.h1`
  padding: 50px;
  text-align: center;
`;

const Browse = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(mockMovies);
  }, []);

  return (
    <BrowseContainer>
      <Header />
      <Title>Browse Movies</Title>
      {movies.length > 0 ? (
        <Row title="All Movies" movies={movies} />
      ) : (
        <div style={{ textAlign: 'center', padding: '50px', color: 'white' }}>
          <h3>No movies available</h3>
          <p>Please check back later for new content.</p>
        </div>
      )}
    </BrowseContainer>
  );
};

export default Browse;