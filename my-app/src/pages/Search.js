import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Row from '../components/Row';
import { searchMovies, mockMovies } from '../services/tmdb';

const SearchContainer = styled.div`
  background-color: #111;
  min-height: 100vh;
  color: white;
  padding-top: 70px;
`;

const SearchBar = styled.div`
  padding: 50px;
  display: flex;
  justify-content: center;
`;

const Input = styled.input`
  width: 50%;
  padding: 15px;
  font-size: 1.2rem;
  border: none;
  border-radius: 5px;
`;

const SearchButton = styled.button`
  padding: 15px 20px;
  font-size: 1.2rem;
  background-color: #e50914;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-left: 10px;
  &:hover {
    background-color: #f40612;
  }
`;

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (searchQuery) => {
    console.log('Search query:', searchQuery);
    if (searchQuery.trim()) {
      try {
        const response = await searchMovies(searchQuery.trim());
        setResults(response.data.results || []);
        console.log('Search results:', response.data.results);
      } catch (error) {
        console.log('Search failed, using mock data');
        // Fallback to mock data
        const filteredResults = mockMovies.filter(movie =>
          movie.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setResults(filteredResults);
      }
    } else {
      setResults([]);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch(query);
    }, 500); // Debounce for 500ms

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <SearchContainer>
      <Header />
      <SearchBar>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Search for movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SearchButton type="submit">Search</SearchButton>
        </form>
      </SearchBar>
      <div style={{ padding: '20px', color: 'white' }}>
        <p>Search query: "{query}"</p>
        <p>Results count: {results.length}</p>
      </div>
      {results.length > 0 ? (
        <Row title="Search Results" movies={results} />
      ) : query && (
        <div style={{ textAlign: 'center', padding: '50px', color: 'white' }}>
          <h3>No movies found</h3>
          <p>Try searching for a different movie title.</p>
        </div>
      )}
    </SearchContainer>
  );
};

export default Search;