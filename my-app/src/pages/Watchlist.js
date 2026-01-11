import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';

const WatchlistContainer = styled.div`
  background-color: #111;
  min-height: 100vh;
  color: white;
  padding-top: 70px;
`;

const HeaderSection = styled.div`
  padding: 0 50px;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  font-weight: 600;
`;

const WatchlistStats = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
`;

const StatsText = styled.span`
  color: #ccc;
  font-size: 1.1rem;
`;

const SortContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const SortLabel = styled.label`
  color: #ccc;
  font-size: 1rem;
`;

const SortSelect = styled.select`
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #e50914;
  }

  option {
    background-color: #333;
    color: white;
  }
`;

const GridContainer = styled.div`
  padding: 0 50px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 50px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    padding: 0 20px;
    gap: 15px;
  }
`;

const MovieCard = styled.div`
  position: relative;
  background-color: #333;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  aspect-ratio: 2/3;

  &:hover {
    transform: scale(1.05);
    z-index: 10;
  }

  &:hover .overlay {
    opacity: 1;
  }
`;

const MoviePoster = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.3s ease;
`;

const PosterFallback = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  text-align: center;
  padding: 10px;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.8) 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 15px;
`;

const MovieTitle = styled.h3`
  font-size: 1rem;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  line-height: 1.3;
`;

const MovieMeta = styled.div`
  font-size: 0.8rem;
  color: #ccc;
  margin-top: 5px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  align-self: flex-end;
`;

const ActionButton = styled.button`
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.5);
  color: white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.3);
    border-color: white;
    transform: scale(1.1);
  }
`;

const RemoveButton = styled(ActionButton)`
  &:hover {
    background-color: #e50914;
    border-color: #e50914;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 100px 50px;
  max-width: 600px;
  margin: 0 auto;
`;

const EmptyTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 20px;
  color: #ccc;
`;

const EmptyText = styled.p`
  font-size: 1.2rem;
  color: #888;
  margin-bottom: 40px;
  line-height: 1.6;
`;

const BrowseButton = styled.button`
  background-color: #e50914;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f40612;
    transform: scale(1.05);
  }
`;

const RecommendationsSection = styled.div`
  padding: 0 50px;
  margin-top: 50px;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: white;
`;

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [sortBy, setSortBy] = useState('recent');
  const [posterErrors, setPosterErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = () => {
    const savedWatchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setWatchlist(savedWatchlist);
  };

  const removeFromWatchlist = (movieId, e) => {
    e.stopPropagation();
    const updatedWatchlist = watchlist.filter(movie => movie.id !== movieId);
    setWatchlist(updatedWatchlist);
    localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
  };

  const playMovie = (movieId, e) => {
    e.stopPropagation();
    navigate(`/movie/${movieId}?autoplay=true`);
  };

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  const handlePosterError = (movieId) => {
    setPosterErrors(prev => ({ ...prev, [movieId]: true }));
  };

  const sortedWatchlist = [...watchlist].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return b.id - a.id; // Assuming higher ID means more recent
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      case 'rating':
        return (b.vote_average || 0) - (a.vote_average || 0);
      case 'year':
        return new Date(b.release_date || '1900-01-01') - new Date(a.release_date || '1900-01-01');
      default:
        return 0;
    }
  });

  const getMovieYear = (movie) => {
    if (movie.release_date) {
      return new Date(movie.release_date).getFullYear();
    }
    return '2023'; // fallback
  };

  const getMovieRating = (movie) => {
    return movie.vote_average ? `${movie.vote_average}/10` : 'N/A';
  };

  return (
    <WatchlistContainer>
      <Header />
      <HeaderSection>
        <Title>My List</Title>
        {watchlist.length > 0 && (
          <WatchlistStats>
            <StatsText>{watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} in your list</StatsText>
            <SortContainer>
              <SortLabel>Sort by:</SortLabel>
              <SortSelect value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="recent">Recently Added</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="rating">Rating</option>
                <option value="year">Release Year</option>
              </SortSelect>
            </SortContainer>
          </WatchlistStats>
        )}
      </HeaderSection>

      {watchlist.length > 0 ? (
        <GridContainer>
          {sortedWatchlist.map((movie) => {
            const posterUrl = movie.poster_path.startsWith('http')
              ? movie.poster_path
              : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

            return (
              <MovieCard key={movie.id} onClick={() => handleMovieClick(movie.id)}>
                {posterErrors[movie.id] ? (
                  <PosterFallback>{movie.title}</PosterFallback>
                ) : (
                  <MoviePoster
                    src={posterUrl}
                    alt={movie.title}
                    onError={() => handlePosterError(movie.id)}
                  />
                )}
                <Overlay className="overlay">
                  <div>
                    <MovieTitle>{movie.title}</MovieTitle>
                    <MovieMeta>
                      {getMovieYear(movie)} • {getMovieRating(movie)}
                    </MovieMeta>
                  </div>
                  <ActionButtons>
                    <ActionButton onClick={(e) => playMovie(movie.id, e)} title="Play">
                      ▶
                    </ActionButton>
                    <RemoveButton
                      onClick={(e) => removeFromWatchlist(movie.id, e)}
                      title="Remove from My List"
                    >
                      ×
                    </RemoveButton>
                  </ActionButtons>
                </Overlay>
              </MovieCard>
            );
          })}
        </GridContainer>
      ) : (
        <EmptyState>
          <EmptyTitle>Your list is empty</EmptyTitle>
          <EmptyText>
            Add movies and TV shows to your list to watch them later.
            Your list is personal to you and updates across all your devices.
          </EmptyText>
          <BrowseButton onClick={() => navigate('/')}>
            Browse Movies
          </BrowseButton>
        </EmptyState>
      )}

      {watchlist.length === 0 && (
        <RecommendationsSection>
          <SectionTitle>You might like</SectionTitle>
          {/* This would normally show recommended movies based on user's preferences */}
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>
            Start adding movies to your list to get personalized recommendations!
          </p>
        </RecommendationsSection>
      )}
    </WatchlistContainer>
  );
};

export default Watchlist;