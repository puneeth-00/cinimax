import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Row from '../components/Row';
import { mockMovies } from '../services/tmdb';

const HomeContainer = styled.div`
  background-color: #111;
  min-height: 100vh;
`;

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [horrorMovies, setHorrorMovies] = useState([]);
  const [romanceMovies, setRomanceMovies] = useState([]);
  const [documentaries, setDocumentaries] = useState([]);

  useEffect(() => {
    console.log('Home useEffect running');

    // For now, directly use mock data to ensure movies show up
    setTrending(mockMovies.slice(0, 7));
    setTopRated(mockMovies.slice(5, 10));
    setActionMovies(mockMovies.filter(m => m.genre_ids?.includes(28) || m.id > 10));
    setComedyMovies(mockMovies.filter(m => m.genre_ids?.includes(35) || m.id > 15));
    setHorrorMovies(mockMovies.filter(m => m.genre_ids?.includes(27) || [14, 12, 20, 21, 22, 23, 24, 25, 26, 27].includes(m.id)));
    setRomanceMovies(mockMovies.filter(m => m.genre_ids?.includes(10749) || [19, 13, 29, 30, 31, 32, 33, 34].includes(m.id)));
    setDocumentaries(mockMovies.filter(m => m.genre_ids?.includes(99) || [6, 35, 36, 37, 38, 39].includes(m.id)));

    console.log('Mock movies loaded directly:', {
      trending: mockMovies.slice(0, 7).length,
      topRated: mockMovies.slice(5, 10).length,
      action: mockMovies.filter(m => m.genre_ids?.includes(28) || m.id > 10).length
    });

    // Comment out API calls for now
    /*
    const fetchData = async () => {
      try {
        const [trendingData, topRatedData, actionData, comedyData, horrorData, romanceData, documentaryData] = await Promise.all([
          fetchTrending(),
          fetchTopRated(),
          fetchActionMovies(),
          fetchComedyMovies(),
          fetchHorrorMovies(),
          fetchRomanceMovies(),
          fetchDocumentaries()
        ]);

        setTrending(trendingData.data.results || []);
        setTopRated(topRatedData.data.results || []);
        setActionMovies(actionData.data.results || []);
        setComedyMovies(comedyData.data.results || []);
        setHorrorMovies(horrorData.data.results || []);
        setRomanceMovies(romanceData.data.results || []);
        setDocumentaries(documentaryData.data.results || []);

        console.log('Movies loaded:', {
          trending: trendingData.data.results?.length || 0,
          topRated: topRatedData.data.results?.length || 0,
          action: actionData.data.results?.length || 0
        });
      } catch (error) {
        console.log('Error fetching data, using mock data as fallback');
        // Fallback to mock data if API fails
        setTrending(mockMovies.slice(0, 7));
        setTopRated(mockMovies.slice(5, 10));
        setActionMovies(mockMovies.filter(m => m.genre_ids?.includes(28) || m.id > 10));
        setComedyMovies(mockMovies.filter(m => m.genre_ids?.includes(35) || m.id > 15));
        setHorrorMovies(mockMovies.filter(m => m.genre_ids?.includes(27) || [14, 12, 20, 21, 22, 23, 24, 25, 26, 27].includes(m.id)));
        setRomanceMovies(mockMovies.filter(m => m.genre_ids?.includes(10749) || [19, 13, 29, 30, 31, 32, 33, 34].includes(m.id)));
        setDocumentaries(mockMovies.filter(m => m.genre_ids?.includes(99) || [6, 35, 36, 37, 38, 39].includes(m.id)));

        console.log('Fallback movies loaded:', {
          trending: mockMovies.slice(0, 7).length,
          topRated: mockMovies.slice(5, 10).length,
          action: mockMovies.filter(m => m.genre_ids?.includes(28) || m.id > 10).length
        });
      }
    };

    fetchData();
    */
  }, []);

  return (
    <HomeContainer>
      <Header />
      <Banner movie={trending[0]} />
      <Row title="Trending Now" movies={trending} />
      <Row title="Top Rated" movies={topRated} />
      <Row title="Action Movies" movies={actionMovies} />
      <Row title="Comedy Movies" movies={comedyMovies} />
      <Row title="Horror Movies" movies={horrorMovies} />
      <Row title="Romance Movies" movies={romanceMovies} />
      <Row title="Documentaries" movies={documentaries} />
    </HomeContainer>
  );
};

export default Home;