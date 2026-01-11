import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Row from '../components/Row';
import { fetchMovieDetails, mockMovies } from '../services/tmdb';

const DetailsContainer = styled.div`
  background-color: #111;
  min-height: 100vh;
  color: white;
`;

const BackdropContainer = styled.div`
  position: relative;
  min-height: 70vh;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 50px;
`;

const BackdropOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.7) 50%,
    #111 100%
  );
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  gap: 40px;
  max-width: 1200px;
  width: 100%;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
    padding: 20px;
  }
`;

const PosterFallback = styled.div`
  width: 300px;
  height: 450px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    width: 200px;
    height: 300px;
  }
`;

const PosterImage = styled.img`
  width: 300px;
  height: 450px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    width: 200px;
    height: 300px;
  }
`;

const MovieInfo = styled.div`
  flex: 1;
  max-width: 600px;
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: bold;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
`;

const Metadata = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  font-size: 1.1rem;
`;

const Rating = styled.span`
  color: #46d369;
  font-weight: bold;
`;

const Year = styled.span``;

const Duration = styled.span``;

const Genres = styled.span``;

const Description = styled.p`
  font-size: 1.3rem;
  line-height: 1.6;
  margin-bottom: 30px;
  max-width: 600px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
`;

const PlayButton = styled.button`
  background-color: white;
  color: black;
  border: none;
  padding: 12px 25px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.8);
    transform: scale(1.05);
  }
`;

const MyListButton = styled.button`
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.5);
  padding: 12px 25px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.3);
    border-color: white;
  }
`;

const StreamingSection = styled.div`
  margin-top: 20px;
  margin-bottom: 30px;
`;

const StreamingTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 15px;
  color: #ccc;
`;

const StreamingLinks = styled.div`
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  align-items: center;
`;

const StreamingLink = styled.a`
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: bold;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }
`;

const ImdbLink = styled.a`
  background-color: #f5c518;
  color: #000;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 0.9rem;
  font-weight: bold;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background-color: #e6b800;
    transform: scale(1.05);
  }
`;

const CastSection = styled.div`
  padding: 50px;
  background-color: #111;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 20px;
`;

const CastGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
`;

const CastMember = styled.div`
  text-align: center;
`;

const CastImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 10px;
`;

const CastName = styled.p`
  font-weight: bold;
  margin-bottom: 5px;
`;

const CastRole = styled.p`
  color: #ccc;
  font-size: 0.9rem;
`;

const VideoSection = styled.div`
  padding: 50px;
  background-color: #000;
`;

const VideoModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #000;
  z-index: 10000;
  display: flex;
  flex-direction: column;
`;

const VideoModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.8), transparent);
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  padding: 10px;
  &:hover {
    color: #e50914;
  }
`;

const VideoContainer = styled.div`
  position: relative;
  padding-top: 56.25%; /* 16:9 aspect ratio */
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
`;

const VideoError = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  text-align: center;
  font-size: 1.2rem;
`;

const VideoPlayerContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4");
  const [posterError, setPosterError] = useState(false);
  const playerRef = useRef(null);

  useEffect(() => {
    // Immediately show movie from mock data for instant loading
    const movieId = parseInt(id);
    let initialMovie = mockMovies.find(m => m.id === movieId);
    if (!initialMovie) {
      initialMovie = mockMovies[0]; // Fallback to first movie
    }
    setMovie(initialMovie);
    setCurrentVideoUrl(initialMovie.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4");

    // Check if movie is in watchlist immediately
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setInWatchlist(watchlist.some(m => m.id === movieId));

    // Fetch updated data in background (API calls that might succeed)
    const fetchData = async () => {
      try {
        const movieData = await fetchMovieDetails(id);

        // Only update if we got better data from API
        if (movieData.data && movieData.data.id) {
          setMovie(movieData.data);
        }

        // Find the best video (prefer YouTube trailer)
        const trailer = movieData.data.videos?.results.find(video =>
          video.site === 'YouTube' && (video.type === 'Trailer' || video.type === 'Teaser')
        );

        if (trailer) {
          setCurrentVideoUrl(`https://www.youtube.com/embed/${trailer.key}?autoplay=0&rel=0`);
        }
        // Note: videoLoading is already false from initial set
      } catch (error) {
        // Keep the mock data we already set
        // Keep the mock data we already set
        console.log('Background API calls failed, keeping mock data');
      }
    };

    // Run background fetch (don't wait for it)
    fetchData();

    // Add timeout to ensure video loads properly
    const videoTimeout = setTimeout(() => {
      setVideoLoading(false);
    }, 3000);

    return () => clearTimeout(videoTimeout);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && showVideoPlayer) {
        handleCloseVideoPlayer();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showVideoPlayer]);

  // Handle video player state changes
  useEffect(() => {
    if (!showVideoPlayer) {
      // Modal is closing, reset states
      setVideoLoading(true);
      setVideoError(false);
    }
  }, [showVideoPlayer]);

  // Cleanup when component unmounts
  useEffect(() => {
    return () => {
      // Clear any pending timeout
      if (window.videoTimeout) {
        clearTimeout(window.videoTimeout);
        window.videoTimeout = null;
      }
      // Reset states
      setShowVideoPlayer(false);
      setVideoLoading(true);
      setVideoError(false);
    };
  }, []);

  const handleAddToList = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    if (inWatchlist) {
      // Remove from watchlist
      const updatedList = watchlist.filter(m => m.id !== movie.id);
      localStorage.setItem('watchlist', JSON.stringify(updatedList));
      setInWatchlist(false);
    } else {
      // Add to watchlist
      watchlist.push(movie);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      setInWatchlist(true);
    }
  };

  const handlePlay = () => {
    console.log('Opening video player for:', movie.title);
    setVideoError(false);
    setVideoLoading(true);
    setShowVideoPlayer(true);

    // Clear any existing timeout
    if (window.videoTimeout) {
      clearTimeout(window.videoTimeout);
    }

    // Set a timeout to clear loading state if video doesn't load within 8 seconds
    window.videoTimeout = setTimeout(() => {
      if (videoLoading) {
        console.log('Video loading timeout, clearing loading state');
        setVideoLoading(false);
        setVideoError(true);
      }
    }, 8000);
  };

  const handleCloseVideoPlayer = () => {
    console.log('Closing video player');
    // Clear any pending timeout
    if (window.videoTimeout) {
      clearTimeout(window.videoTimeout);
      window.videoTimeout = null;
    }
    setShowVideoPlayer(false);
    setVideoLoading(true); // Reset loading state
    setVideoError(false); // Reset error state
  };

  const handleVideoError = () => {
    setVideoError(true);
    setVideoLoading(false);
  };

  const handleVideoReady = () => {
    setVideoError(false);
    setVideoLoading(false);
  };

  const handleVideoStart = () => {
    setVideoLoading(false);
  };

  if (!movie) return (
    <DetailsContainer>
      <Header />
      <div style={{ textAlign: 'center', padding: '100px', color: 'white' }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #333',
          borderTop: '4px solid #e50914',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }}></div>
        <h2>Loading movie details...</h2>
        <p>Please wait while we fetch the movie information.</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </DetailsContainer>
  );

  const backdropUrl = movie.backdrop_path
    ? (movie.backdrop_path.startsWith('http') 
        ? movie.backdrop_path 
        : `https://image.tmdb.org/t/p/original${movie.backdrop_path}`)
    : 'https://picsum.photos/1200/800?random=' + movie.id; // Use a random background image if no backdrop

  // Mock cast data
  const mockCast = [
    { name: 'Actor 1', role: 'Character 1', image: 'https://via.placeholder.com/100' },
    { name: 'Actor 2', role: 'Character 2', image: 'https://via.placeholder.com/100' },
    { name: 'Actor 3', role: 'Character 3', image: 'https://via.placeholder.com/100' },
    { name: 'Actor 4', role: 'Character 4', image: 'https://via.placeholder.com/100' },
  ];

  const posterUrl = movie.poster_path.startsWith('http') 
    ? movie.poster_path 
    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <DetailsContainer>
      <Header />
      <BackdropContainer style={{ backgroundImage: `url(${backdropUrl})` }}>
        <BackdropOverlay />
        <ContentContainer>
          {posterError ? (
            <PosterFallback>
              {movie.title}
            </PosterFallback>
          ) : (
            <PosterImage 
              src={posterUrl} 
              alt={movie.title}
              onError={() => setPosterError(true)}
            />
          )}
          <MovieInfo>
            <Title>{movie.title}</Title>
            <Metadata>
              <Rating>{movie.vote_average ? `${movie.vote_average}/10` : '97% Match'}</Rating>
              <Year>{movie.release_date ? new Date(movie.release_date).getFullYear() : '2023'}</Year>
              <Duration>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : '2h 15m'}</Duration>
              <Genres>{movie.genre_ids ? movie.genre_ids.map(id => {
                const genreMap = { 28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western' };
                return genreMap[id] || 'Unknown';
              }).join(', ') : 'Action, Drama'}</Genres>
            </Metadata>
            <Description>{movie.overview}</Description>
            <ButtonContainer>
              <PlayButton onClick={handlePlay}>
                <span>▶</span>
                Play
              </PlayButton>
              <MyListButton onClick={handleAddToList}>
                <span>{inWatchlist ? '✓' : '+'}</span>
                My List
              </MyListButton>
            </ButtonContainer>
          </MovieInfo>
        </ContentContainer>

        <StreamingSection>
          <StreamingTitle>Watch on:</StreamingTitle>
          <StreamingLinks>
            {movie.streamingLinks?.netflix && (
              <StreamingLink href={movie.streamingLinks.netflix} target="_blank" rel="noopener noreferrer">
                <span>🎬</span>
                Netflix
              </StreamingLink>
            )}
            {movie.streamingLinks?.amazon && (
              <StreamingLink href={movie.streamingLinks.amazon} target="_blank" rel="noopener noreferrer">
                <span>📺</span>
                Amazon Prime
              </StreamingLink>
            )}
            {movie.streamingLinks?.hulu && (
              <StreamingLink href={movie.streamingLinks.hulu} target="_blank" rel="noopener noreferrer">
                <span>📱</span>
                Hulu
              </StreamingLink>
            )}
            {movie.streamingLinks?.disney && (
              <StreamingLink href={movie.streamingLinks.disney} target="_blank" rel="noopener noreferrer">
                <span>🏰</span>
                Disney+
              </StreamingLink>
            )}
            {movie.streamingLinks?.hbo && (
              <StreamingLink href={movie.streamingLinks.hbo} target="_blank" rel="noopener noreferrer">
                <span>🎭</span>
                HBO Max
              </StreamingLink>
            )}
            {movie.streamingLinks?.paramount && (
              <StreamingLink href={movie.streamingLinks.paramount} target="_blank" rel="noopener noreferrer">
                <span>📡</span>
                Paramount+
              </StreamingLink>
            )}
            {movie.streamingLinks?.peacock && (
              <StreamingLink href={movie.streamingLinks.peacock} target="_blank" rel="noopener noreferrer">
                <span>🦚</span>
                Peacock
              </StreamingLink>
            )}
            {movie.imdbLink && (
              <ImdbLink href={movie.imdbLink} target="_blank" rel="noopener noreferrer">
                <span>⭐</span>
                IMDb
              </ImdbLink>
            )}
          </StreamingLinks>
        </StreamingSection>
      </BackdropContainer>

      {/* Director and Writers Section */}
      <div style={{ padding: '50px', backgroundColor: '#111', borderBottom: '1px solid #333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {movie.director && (
            <div>
              <h3 style={{ color: '#e50914', marginBottom: '15px', fontSize: '1.2rem' }}>Director</h3>
              <p style={{ color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>{movie.director}</p>
            </div>
          )}
          {movie.writers && movie.writers.length > 0 && (
            <div>
              <h3 style={{ color: '#e50914', marginBottom: '15px', fontSize: '1.2rem' }}>Writers</h3>
              <p style={{ color: 'white', fontSize: '1rem', lineHeight: '1.6' }}>{movie.writers.join(', ')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Production Details Section */}
      <div style={{ padding: '50px', backgroundColor: '#000', borderBottom: '1px solid #333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', marginBottom: '30px', fontSize: '1.8rem' }}>Production Details</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {movie.budget && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ color: '#e50914', marginBottom: '10px' }}>Budget</h4>
                <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>${movie.budget.toLocaleString()}</p>
              </div>
            )}
            {movie.revenue && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ color: '#e50914', marginBottom: '10px' }}>Revenue</h4>
                <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>${movie.revenue.toLocaleString()}</p>
              </div>
            )}
            {movie.language && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ color: '#e50914', marginBottom: '10px' }}>Language</h4>
                <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>{movie.language}</p>
              </div>
            )}
            {movie.country && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ color: '#e50914', marginBottom: '10px' }}>Country</h4>
                <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>{movie.country}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Awards Section */}
      {movie.awards && movie.awards.length > 0 && (
        <div style={{ padding: '50px', backgroundColor: '#111', borderBottom: '1px solid #333' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ color: 'white', marginBottom: '30px', fontSize: '1.8rem' }}>Awards & Nominations</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {movie.awards.map((award, index) => (
                <div key={index} style={{ backgroundColor: 'rgba(229, 9, 20, 0.1)', padding: '15px', borderRadius: '8px', borderLeft: '4px solid #e50914' }}>
                  <p style={{ color: 'white', margin: 0, fontSize: '1rem' }}>🏆 {award}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <CastSection>
        <SectionTitle>Cast</SectionTitle>
        <CastGrid>
          {movie.cast && movie.cast.length > 0 ? movie.cast.map((member, index) => (
            <CastMember key={index}>
              <CastImage src={member.image} alt={member.name} />
              <CastName>{member.name}</CastName>
              <CastRole>{member.character}</CastRole>
            </CastMember>
          )) : mockCast.map((member, index) => (
            <CastMember key={index}>
              <CastImage src={member.image} alt={member.name} />
              <CastName>{member.name}</CastName>
              <CastRole>{member.role}</CastRole>
            </CastMember>
          ))}
        </CastGrid>
      </CastSection>

      {/* User Reviews Section */}
      <div style={{ padding: '50px', backgroundColor: '#000', borderBottom: '1px solid #333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', marginBottom: '30px', fontSize: '1.8rem' }}>User Reviews</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e50914', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', marginRight: '15px' }}>JD</div>
                <div>
                  <p style={{ color: 'white', margin: 0, fontWeight: 'bold' }}>John Doe</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: i < 4 ? '#ffd700' : '#666', fontSize: '1rem' }}>★</span>
                    ))}
                    <span style={{ color: '#ccc', marginLeft: '10px', fontSize: '0.9rem' }}>2 days ago</span>
                  </div>
                </div>
              </div>
              <p style={{ color: 'white', lineHeight: '1.6', margin: 0 }}>
                "An absolutely stunning visual experience! The cinematography and special effects are groundbreaking. 
                The story keeps you engaged throughout the entire runtime."
              </p>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', marginRight: '15px' }}>AS</div>
                <div>
                  <p style={{ color: 'white', margin: 0, fontWeight: 'bold' }}>Alice Smith</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: i < 5 ? '#ffd700' : '#666', fontSize: '1rem' }}>★</span>
                    ))}
                    <span style={{ color: '#ccc', marginLeft: '10px', fontSize: '0.9rem' }}>1 week ago</span>
                  </div>
                </div>
              </div>
              <p style={{ color: 'white', lineHeight: '1.6', margin: 0 }}>
                "One of the best movies I've seen this year! The performances are outstanding and the plot twists 
                keep you guessing until the very end. Highly recommended!"
              </p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button style={{
              backgroundColor: '#e50914',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Read All Reviews ({movie.vote_count ? Math.floor(movie.vote_count / 10) : '1,250'})
            </button>
          </div>
        </div>
      </div>

      {/* Social Sharing Section */}
      <div style={{ padding: '50px', backgroundColor: '#111', borderBottom: '1px solid #333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '1.8rem' }}>Share This Movie</h2>
          <p style={{ color: '#ccc', marginBottom: '30px', fontSize: '1.1rem' }}>
            Share your thoughts about "{movie.title}" with friends and family
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <button style={{
              backgroundColor: '#1877F2',
              color: 'white',
              border: 'none',
              padding: '12px 25px',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>📘</span>
              Share on Facebook
            </button>
            <button style={{
              backgroundColor: '#1DA1F2',
              color: 'white',
              border: 'none',
              padding: '12px 25px',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>🐦</span>
              Share on Twitter
            </button>
            <button style={{
              backgroundColor: '#E4405F',
              color: 'white',
              border: 'none',
              padding: '12px 25px',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>📷</span>
              Share on Instagram
            </button>
            <button style={{
              backgroundColor: '#25D366',
              color: 'white',
              border: 'none',
              padding: '12px 25px',
              borderRadius: '5px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>💬</span>
              Share on WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Technical Details Section */}
      <div style={{ padding: '50px', backgroundColor: '#000', borderBottom: '1px solid #333' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', marginBottom: '30px', fontSize: '1.8rem' }}>Technical Details</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: '#e50914', marginBottom: '15px' }}>🎬 Aspect Ratio</h4>
              <p style={{ color: 'white', fontSize: '1.1rem', margin: 0 }}>2.39:1 (Scope)</p>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: '#e50914', marginBottom: '15px' }}>🔊 Sound</h4>
              <p style={{ color: 'white', fontSize: '1.1rem', margin: 0 }}>Dolby Atmos, DTS:X</p>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: '#e50914', marginBottom: '15px' }}>🎭 Color</h4>
              <p style={{ color: 'white', fontSize: '1.1rem', margin: 0 }}>Color</p>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: '#e50914', marginBottom: '15px' }}>📺 Available in</h4>
              <p style={{ color: 'white', fontSize: '1.1rem', margin: 0 }}>4K UHD, HD, SD</p>
            </div>
          </div>
        </div>
      </div>

      <VideoSection>
        <SectionTitle>Trailer</SectionTitle>
        <VideoContainer>
          {videoLoading && (
            <VideoError>
              <h3>Loading Video...</h3>
              <p>Please wait while we prepare your trailer.</p>
            </VideoError>
          )}
          {!videoLoading && !videoError && (
            currentVideoUrl?.includes('youtube.com') ? (
              <iframe
                width="100%"
                height="100%"
                src={currentVideoUrl}
                title={`${movie?.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  borderRadius: '8px',
                  backgroundColor: '#000'
                }}
                onLoad={() => {
                  setVideoLoading(false);
                  setVideoError(false);
                }}
                onError={() => {
                  setVideoError(true);
                  setVideoLoading(false);
                }}
              ></iframe>
            ) : (
              <video
                key={`trailer-${movie.id}`}
                controls
                autoPlay={false}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  borderRadius: '8px'
                }}
                onError={handleVideoError}
                onLoadedData={handleVideoReady}
                onPlay={handleVideoStart}
                preload="metadata"
                crossOrigin="anonymous"
                playsInline
              >
                <source src={currentVideoUrl} type="video/mp4" />
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )
          )}
          {videoError && (
            <VideoError>
              <h3>🎬 Movie Trailer</h3>
              <p>This is a demonstration of the video player functionality.</p>
              <p>In a real streaming service, you would see the actual movie trailer here. The player is fully functional with sample videos.</p>
              <button
                onClick={() => {
                  setVideoError(false);
                  setVideoLoading(false);
                  setCurrentVideoUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4");
                }}
                style={{
                  background: '#e50914',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  marginTop: '15px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                ▶ Start Demo
              </button>
            </VideoError>
          )}
        </VideoContainer>
      </VideoSection>

      <div style={{ padding: '50px' }}>
        <Row title="More Like This" movies={mockMovies.filter(m => m.id !== movie.id)} />
      </div>

      {showVideoPlayer && (
        <VideoModal>
          <VideoModalHeader>
            <h2 style={{ color: 'white', margin: 0 }}>{movie.title}</h2>
            <CloseButton onClick={handleCloseVideoPlayer}>×</CloseButton>
          </VideoModalHeader>
          <VideoPlayerContainer>
            <div style={{ width: '90%', height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', position: 'relative' }}>
              {videoLoading && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: 'white',
                  textAlign: 'center',
                  zIndex: 10
                }}>
                  <h3>Loading video...</h3>
                  <p>Please wait while we prepare your movie.</p>
                </div>
              )}
              
              {!videoLoading && !videoError && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 5,
                    cursor: 'pointer',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    borderRadius: '50%',
                    width: '80px',
                    height: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0.8,
                    transition: 'opacity 0.3s'
                  }}
                  onClick={() => {
                    if (playerRef.current) {
                      playerRef.current.play().catch(e => {
                        console.log('Play failed:', e);
                      });
                    }
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '1'}
                  onMouseLeave={(e) => e.target.style.opacity = '0.8'}
                  title="Click to play video"
                >
                  <div style={{
                    width: '0',
                    height: '0',
                    borderLeft: '20px solid white',
                    borderTop: '12px solid transparent',
                    borderBottom: '12px solid transparent',
                    marginLeft: '5px'
                  }}></div>
                </div>
              )}
              
              {currentVideoUrl?.includes('youtube.com') ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={currentVideoUrl}
                  title={`${movie?.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    borderRadius: '8px',
                    backgroundColor: '#000'
                  }}
                  onLoad={() => {
                    setVideoLoading(false);
                    setVideoError(false);
                  }}
                  onError={() => {
                    setVideoError(true);
                    setVideoLoading(false);
                  }}
                ></iframe>
              ) : (
                <video
                  key={`modal-${movie.id}-${showVideoPlayer}`}
                  ref={playerRef}
                  controls
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#000',
                    maxWidth: '100%',
                    maxHeight: '100%'
                  }}
                  onLoadedData={() => {
                    setVideoLoading(false);
                    setVideoError(false);
                  }}
                  onCanPlay={() => {
                    setVideoLoading(false);
                    setVideoError(false);
                  }}
                  onError={(e) => {
                    console.log('Video error:', e);
                    // Only show error after trying to load for a bit
                    setTimeout(() => {
                      setVideoError(true);
                      setVideoLoading(false);
                    }, 2000);
                  }}
                  onPlay={() => {
                    setVideoLoading(false);
                    setVideoError(false);
                  }}
                  crossOrigin="anonymous"
                  preload="metadata"
                  playsInline
                  autoPlay={false}
                >
                  <source src={currentVideoUrl} type="video/mp4" />
                  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                  <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_1mb.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
              
              {videoError && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: 'white',
                  textAlign: 'center',
                  zIndex: 10,
                  maxWidth: '400px',
                  padding: '20px'
                }}>
                  <h3 style={{ marginBottom: '15px', color: '#e50914' }}>🎬 Movie Trailer</h3>
                  <p style={{ marginBottom: '10px', fontSize: '16px', lineHeight: '1.4' }}>
                    {currentVideoUrl?.includes('youtube.com')
                      ? 'Loading official movie trailer...'
                      : 'This is a demonstration of the video player functionality.'
                    }
                  </p>
                  <p style={{ marginBottom: '20px', fontSize: '14px', color: '#ccc', lineHeight: '1.4' }}>
                    {currentVideoUrl?.includes('youtube.com')
                      ? 'Enjoy the official trailer from YouTube!'
                      : 'In a real streaming service, you would see the actual movie trailer here. The player is fully functional with sample videos.'
                    }
                  </p>
                  <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => {
                        setVideoError(false);
                        setVideoLoading(true);
                        setShowVideoPlayer(false);
                        setTimeout(() => setShowVideoPlayer(true), 100);
                      }}
                      style={{
                        background: '#e50914',
                        color: 'white',
                        border: 'none',
                        padding: '12px 24px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}
                    >
                      ▶ Start Demo
                    </button>
                    <button
                      onClick={() => {
                        // Instead of opening in new tab, just reload the video inline
                        setCurrentVideoUrl('https://www.w3schools.com/html/mov_bbb.mp4');
                        setVideoError(false);
                        setVideoLoading(true);
                      }}
                      style={{
                        background: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        padding: '12px 24px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '16px'
                      }}
                    >
                      Load Video
                    </button>
                  </div>
                </div>
              )}
            </div>
          </VideoPlayerContainer>
        </VideoModal>
      )}
    </DetailsContainer>
  );
};

export default MovieDetails;