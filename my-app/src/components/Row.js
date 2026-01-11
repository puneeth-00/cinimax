import React from 'react';
import styled from 'styled-components';
import MovieCard from './MovieCard';

const RowContainer = styled.div`
  margin-left: 20px;
  color: white;
`;

const Title = styled.h2`
  margin-bottom: 10px;
`;

const MoviesContainer = styled.div`
  display: flex;
  overflow-x: scroll;
  overflow-y: hidden;
  padding: 20px 0;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Row = ({ title, movies }) => {
  if (!movies || movies.length === 0) {
    return null; // Don't render empty rows
  }

  return (
    <RowContainer>
      <Title>{title}</Title>
      <MoviesContainer>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MoviesContainer>
    </RowContainer>
  );
};

export default Row;