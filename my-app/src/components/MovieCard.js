import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

// Card with a little gap on both sides
const Card = styled.div`
  width: 250px;
  height: 375px;
  cursor: pointer;
  transition: transform 0.2s;
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  position: relative;
  flex-shrink: 0;
  margin: 0 10px;

  &:hover {
    transform: scale(1.05);
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.2s;

  ${Card}:hover & {
    opacity: 1;
  }
`;

const PlayButton = styled.button`
  background-color: white;
  color: black;
  border: none;
  padding: 8px 16px;
  font-size: 0.9rem;
  font-weight: bold;
  cursor: pointer;
  border-radius: 5px;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.8);
    transform: scale(1.05);
  }
`;

const Button = styled.button`
  background-color: ${props => props.added ? 'rgba(255, 255, 255, 0.2)' : '#e50914'};
  color: white;
  border: ${props => props.added ? '2px solid rgba(255, 255, 255, 0.5)' : 'none'};
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 5px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    background-color: ${props => props.added ? 'rgba(255, 255, 255, 0.3)' : '#f40612'};
    border-color: ${props => props.added ? 'white' : 'none'};
    transform: scale(1.05);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }
`;

const CheckmarkAnimation = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.5rem;
  color: #46d369;
  opacity: ${props => props.show ? 1 : 0};
  transition: all 0.3s ease;
  pointer-events: none;
`;

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showCheckmark, setShowCheckmark] = useState(false);

  // ✅ SAFE image URL (handles null poster_path)
  const imageUrl = movie?.poster_path
    ? movie.poster_path.startsWith("http")
      ? movie.poster_path
      : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setAdded(watchlist.some((m) => m.id === movie.id));
  }, [movie.id]);

  // ✅ Prevent blank cards
  useEffect(() => {
    if (!imageUrl) {
      setImageError(true);
      return;
    }

    const img = new Image();
    img.onload = () => setImageError(false);
    img.onerror = () => setImageError(true);
    img.src = imageUrl;
  }, [imageUrl]);

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  const handleAddToList = (e) => {
    e.stopPropagation();
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    const index = watchlist.findIndex((m) => m.id === movie.id);

    if (index === -1) {
      watchlist.push(movie);
      setAdded(true);
      setShowCheckmark(true);
      setTimeout(() => setShowCheckmark(false), 1500);
    } else {
      watchlist.splice(index, 1);
      setAdded(false);
    }

    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    navigate(`/movie/${movie.id}?autoplay=true`);
  };

  return (
    <Card
      onClick={handleClick}
      style={{
        backgroundImage: imageError
          ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          : `url(${imageUrl})`,
        backgroundColor: imageError ? "#333" : "transparent",
      }}
    >
      {imageError && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: "bold",
            textShadow: "1px 1px 2px rgba(0,0,0,0.8)",
            padding: "5px",
          }}
        >
          {movie.title}
        </div>
      )}

      <Overlay>
        <PlayButton onClick={handlePlay}>
          <span>▶</span>
          Play
        </PlayButton>
        <Button onClick={handleAddToList} added={added}>
          {added ? "✓ Added" : "+ My List"}
          <CheckmarkAnimation show={showCheckmark}>✓</CheckmarkAnimation>
        </Button>
      </Overlay>
    </Card>
  );
};

export default MovieCard;
