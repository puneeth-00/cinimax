import React from 'react';
import styled from 'styled-components';

const BannerContainer = styled.div`
  position: relative;
  height: 80vh;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding-left: 50px;
  background-color: #333;
`;

const BannerContent = styled.div`
  max-width: 500px;
  color: white;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 1.2rem;
  margin-bottom: 20px;
  line-height: 1.5;
`;

const Button = styled.button`
  background-color: #e50914;
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  margin-right: 10px;
  &:hover {
    background-color: #f40612;
  }
`;

const Banner = ({ movie }) => {
  const backgroundImage = movie ? `url(https://picsum.photos/1920/1080?random=${movie.id})` : 'linear-gradient(to right, #000, #333)';

  return (
    <BannerContainer style={{ backgroundImage }}>
      <BannerContent>
        <Title>{movie ? movie.title : 'Cinimax 🎥'}</Title>
        <Description>
          {movie ? movie.overview : 'Discover your next favorite movie or TV show.'}
        </Description>
        <Button>Play</Button>
        <Button>My List</Button>
      </BannerContent>
    </BannerContainer>
  );
};

export default Banner;