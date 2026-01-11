import axios from 'axios';

// Get your free API key from: https://www.themoviedb.org/settings/api
const API_KEY = process.env.REACT_APP_TMDB_API_KEY || 'YOUR_TMDB_API_KEY'; // Replace with actual API key
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const fetchTrending = async () => {
  try {
    const response = await api.get('/trending/movie/week');
    return response;
  } catch (error) {
    console.log('Using mock data for trending movies');
    return { data: { results: mockMovies.slice(0, 5) } };
  }
};

export const fetchTopRated = async () => {
  try {
    const response = await api.get('/movie/top_rated');
    return response;
  } catch (error) {
    console.log('Using mock data for top rated movies');
    return { data: { results: mockMovies.slice(5, 10) } };
  }
};

export const fetchActionMovies = async () => {
  try {
    const response = await api.get('/discover/movie', { params: { with_genres: 28 } });
    return response;
  } catch (error) {
    console.log('Using mock data for action movies');
    return { data: { results: mockMovies.filter(m => m.genre_ids?.includes(28) || m.id > 10) } };
  }
};

export const fetchComedyMovies = async () => {
  try {
    const response = await api.get('/discover/movie', { params: { with_genres: 35 } });
    return response;
  } catch (error) {
    console.log('Using mock data for comedy movies');
    return { data: { results: mockMovies.filter(m => m.genre_ids?.includes(35) || m.id > 15) } };
  }
};

export const fetchHorrorMovies = async () => {
  try {
    const response = await api.get('/discover/movie', { params: { with_genres: 27 } });
    return response;
  } catch (error) {
    console.log('Using mock data for horror movies');
    return { data: { results: mockMovies.filter(m => m.genre_ids?.includes(27) || [14, 12, 20, 21, 22, 23, 24, 25, 26, 27].includes(m.id)) } };
  }
};

export const fetchRomanceMovies = async () => {
  try {
    const response = await api.get('/discover/movie', { params: { with_genres: 10749 } });
    return response;
  } catch (error) {
    console.log('Using mock data for romance movies');
    return { data: { results: mockMovies.filter(m => m.genre_ids?.includes(10749) || [19, 13, 29, 30, 31, 32, 33, 34].includes(m.id)) } };
  }
};

export const fetchDocumentaries = async () => {
  try {
    const response = await api.get('/discover/movie', { params: { with_genres: 99 } });
    return response;
  } catch (error) {
    console.log('Using mock data for documentaries');
    return { data: { results: mockMovies.filter(m => m.genre_ids?.includes(99) || m.id === 6) } };
  }
};

export const fetchMovieDetails = async (id) => {
  try {
    const response = await api.get(`/movie/${id}`, { params: { append_to_response: 'videos' } });
    return response;
  } catch (error) {
    console.log('Using mock data for movie details');
    const foundMovie = mockMovies.find(m => m.id === parseInt(id));
    return { data: foundMovie || mockMovies[0] }; // Fallback to first movie if not found
  }
};

export const searchMovies = async (query) => {
  // For demo purposes, always use mock data
  console.log('Searching with mock data for query:', query);
  return { data: { results: mockMovies.filter(movie => movie.title.toLowerCase().includes(query.toLowerCase())) } };
};

export const fetchMovieVideos = async (id) => {
  try {
    const response = await api.get(`/movie/${id}/videos`);
    return response;
  } catch (error) {
    console.log('Using mock video data');
    return { data: { results: [{ key: 'mov_bbb', site: 'YouTube', type: 'Trailer' }] } };
  }
};

// Mock data for demo purposes
export const mockMovies = [
  {
    id: 1,
    title: 'Avatar: Fire and Ash',
    overview: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Metkayina clan to protect their planet.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avatar-fire-and-ash-et00407893-1765890770.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=avatar',
    genre_ids: [28, 12, 14, 878],
    release_date: '2025-12-19',
    runtime: 192,
    budget: 350000000,
    revenue: 2800000000,
    vote_average: 8.2,
    vote_count: 125000,
    language: 'English',
    country: 'United States',
    director: 'James Cameron',
    writers: ['James Cameron', 'Rick Jaffa', 'Amanda Silver'],
    production_companies: ['20th Century Studios', 'Lightstorm Entertainment'],
    awards: ['Academy Award for Best Visual Effects (Nominated)', 'Golden Globe for Best Motion Picture - Drama (Nominated)'],
    cast: [
      { name: 'Sam Worthington', character: 'Jake Sully', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=SW' },
      { name: 'Zoe Saldana', character: 'Ney\'tiri', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=ZS' },
      { name: 'Sigourney Weaver', character: 'Kiri', image: 'https://via.placeholder.com/100x150/50E3C2/FFFFFF?text=SW' },
      { name: 'Stephen Lang', character: 'Colonel Miles Quaritch', image: 'https://via.placeholder.com/100x150/F5A623/FFFFFF?text=SL' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1630029/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=avatar+the+way+of+water',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null,
      peacock: null
    }
  },
  {
    id: 2,
    title: 'IKKIS',
    overview: 'Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/ikkis-et00388415-1765283297.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=dune',
    genre_ids: [878, 12],
    release_date: '2021-10-22',
    runtime: 155,
    budget: 165000000,
    revenue: 401800000,
    vote_average: 8.0,
    vote_count: 85000,
    language: 'English',
    country: 'United States',
    director: 'Denis Villeneuve',
    writers: ['Jon Spaihts', 'Denis Villeneuve', 'Eric Roth'],
    production_companies: ['Warner Bros. Pictures', 'Legendary Entertainment'],
    awards: ['Academy Award for Best Cinematography (Nominated)', 'Golden Globe for Best Motion Picture - Drama (Nominated)'],
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=TC' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=RF' },
      { name: 'Oscar Isaac', character: 'Duke Leto Atreides', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=OI' },
      { name: 'Zendaya', character: 'Chani', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=Z' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1160419/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=dune+movie',
      hulu: 'https://www.hulu.com/movie/dune',
      disney: null,
      hbo: 'https://www.hbomax.com/movies/dune',
      paramount: null,
      peacock: null
    }
  },
  {
    id: 3,
    title: 'Top Gun: Maverick',
    overview: 'After more than thirty years of service as one of the Navy\'s top aviators, Pete "Maverick" Mitchell is where he belongs, pushing the envelope as a courageous test pilot.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/top-gun-maverick-et00076943-1664258440.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=topgun',
    genre_ids: [28, 18],
    release_date: '2022-05-27',
    runtime: 130,
    budget: 170000000,
    revenue: 1488000000,
    vote_average: 8.3,
    vote_count: 92000,
    language: 'English',
    country: 'United States',
    director: 'Joseph Kosinski',
    writers: ['Ehren Kruger', 'Eric Warren Singer', 'Christopher McQuarrie'],
    production_companies: ['Paramount Pictures', 'Skydance Media', 'Jerry Bruckheimer Films'],
    awards: ['Academy Award for Best Sound (Nominated)', 'Golden Globe for Best Motion Picture - Drama (Nominated)'],
    cast: [
      { name: 'Tom Cruise', character: 'Captain Pete "Maverick" Mitchell', image: 'https://via.placeholder.com/100x150/9013FE/FFFFFF?text=TC' },
      { name: 'Miles Teller', character: 'Lieutenant Bradley "Rooster" Bradshaw', image: 'https://via.placeholder.com/100x150/B8E986/FFFFFF?text=MT' },
      { name: 'Jennifer Connelly', character: 'Penny Benjamin', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=JC' },
      { name: 'Jon Hamm', character: 'Admiral Beau "Cyclone" Simpson', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=JH' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1745960/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=top+gun+maverick',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: 'https://www.paramountplus.com/movies/top-gun-maverick/6gG8f8QX8g/',
      peacock: null
    }
  },
  {
    id: 4,
    title: 'The Batman',
    overview: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/the-batman-et00129624-1662624581.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=batman',
    genre_ids: [80, 18, 53],
    release_date: '2022-03-04',
    runtime: 176,
    budget: 185000000,
    revenue: 770900000,
    vote_average: 7.8,
    vote_count: 78000,
    language: 'English',
    country: 'United States',
    director: 'Matt Reeves',
    writers: ['Matt Reeves', 'Peter Craig'],
    production_companies: ['Warner Bros. Pictures', 'DC Films', '6th & Idaho'],
    awards: ['Academy Award for Best Cinematography (Nominated)', 'Golden Globe for Best Original Score (Nominated)'],
    cast: [
      { name: 'Robert Pattinson', character: 'Bruce Wayne / Batman', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=RP' },
      { name: 'Zoë Kravitz', character: 'Selina Kyle / Catwoman', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=ZK' },
      { name: 'Paul Dano', character: 'Edward Nashton / The Riddler', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=PD' },
      { name: 'Jeffrey Wright', character: 'James Gordon', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=JW' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1877830/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=the+batman+movie',
      hulu: 'https://www.hulu.com/movie/the-batman',
      disney: null,
      hbo: 'https://www.hbomax.com/movies/the-batman',
      paramount: null,
      peacock: null
    }
  },
  {
    id: 5,
    title: 'Black Panther: Wakanda Forever',
    overview: 'The people of Wakanda fight to protect their home from intervening world powers as they mourn the death of King T\'Challa.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/black-panther-wakanda-forever-et00310792-1666006244.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=wakanda',
    genre_ids: [28, 12, 18],
    release_date: '2022-11-11',
    runtime: 161,
    budget: 250000000,
    revenue: 859100000,
    vote_average: 7.2,
    vote_count: 65000,
    language: 'English',
    country: 'United States',
    director: 'Ryan Coogler',
    writers: ['Ryan Coogler', 'Joe Robert Cole'],
    production_companies: ['Marvel Studios', 'Walt Disney Pictures'],
    awards: ['Academy Award for Best Original Song (Won)', 'Golden Globe for Best Motion Picture - Drama (Nominated)'],
    cast: [
      { name: 'Letitia Wright', character: 'Shuri', image: 'https://via.placeholder.com/100x150/9013FE/FFFFFF?text=LW' },
      { name: 'Lupita Nyong\'o', character: 'Nakia', image: 'https://via.placeholder.com/100x150/B8E986/FFFFFF?text=LN' },
      { name: 'Danai Gurira', character: 'Okoye', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=DG' },
      { name: 'Winston Duke', character: 'M\'Baku', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=WD' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt9114286/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=black+panther+wakanda+forever',
      hulu: null,
      disney: 'https://www.disneyplus.com/movies/black-panther-wakanda-forever/1fLxC4tPgvqL',
      hbo: null,
      paramount: null,
      peacock: null
    }
  },
  {
    id: 6,
    title: 'Guardians of the Galaxy Vol. 3',
    overview: 'Peter Quill, still reeling from the loss of Gamora, must rally his team around him to defend the universe along with protecting one of their own.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/guardians-of-the-galaxy-vol-3-et00310794-1683529214.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=guardians',
    genre_ids: [28, 12, 35, 878],
    release_date: '2023-05-05',
    runtime: 150,
    budget: 250000000,
    revenue: 845600000,
    vote_average: 8.0,
    vote_count: 72000,
    language: 'English',
    country: 'United States',
    director: 'James Gunn',
    writers: ['James Gunn'],
    production_companies: ['Marvel Studios', 'Walt Disney Pictures'],
    awards: ['Golden Globe for Best Original Score (Nominated)'],
    cast: [
      { name: 'Chris Pratt', character: 'Peter Quill / Star-Lord', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=CP' },
      { name: 'Zoe Saldana', character: 'Gamora', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=ZS' },
      { name: 'Dave Bautista', character: 'Drax', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=DB' },
      { name: 'Karen Gillan', character: 'Nebula', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=KG' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt6791350/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=guardians+of+the+galaxy+vol+3',
      hulu: null,
      disney: 'https://www.disneyplus.com/movies/guardians-of-the-galaxy-vol-3/1fLxC4tPgvqL',
      hbo: null,
      paramount: null,
      peacock: null
    }
  },
  {
    id: 7,
    title: 'Oppenheimer',
    overview: 'The story of J. Robert Oppenheimer\'s role in the development of the atomic bomb during World War II.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/oppenheimer-et00347867-1700808846.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=oppenheimer',
    genre_ids: [18, 36],
    release_date: '2023-07-21',
    runtime: 180,
    budget: 100000000,
    revenue: 952000000,
    vote_average: 8.3,
    vote_count: 85000,
    language: 'English',
    country: 'United States',
    director: 'Christopher Nolan',
    writers: ['Christopher Nolan'],
    production_companies: ['Universal Pictures', 'Syncopy Inc.'],
    awards: ['Academy Award for Best Picture (Won)', 'Academy Award for Best Director (Won)', 'Golden Globe for Best Motion Picture - Drama (Won)'],
    cast: [
      { name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', image: 'https://via.placeholder.com/100x150/9013FE/FFFFFF?text=CM' },
      { name: 'Emily Blunt', character: 'Katherine Oppenheimer', image: 'https://via.placeholder.com/100x150/B8E986/FFFFFF?text=EB' },
      { name: 'Matt Damon', character: 'General Leslie Groves', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=MD' },
      { name: 'Robert Downey Jr.', character: 'Lewis Strauss', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=RDJ' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt15398776/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=oppenheimer+movie',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: 'https://www.paramountplus.com/movies/oppenheimer/2L7Q7Z8QX8g/',
      peacock: 'https://www.peacocktv.com/watch/asset/movies/drama/oppenheimer/2L7Q7Z8QX8g/'
    }
  },
  {
    id: 8,
    title: 'Barbie',
    overview: 'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/barbie-et00072466-1702637926.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=barbie',
    genre_ids: [35, 12, 14],
    release_date: '2023-07-21',
    runtime: 114,
    budget: 145000000,
    revenue: 1444000000,
    vote_average: 6.9,
    vote_count: 68000,
    language: 'English',
    country: 'United States',
    director: 'Greta Gerwig',
    writers: ['Greta Gerwig', 'Noah Baumbach'],
    production_companies: ['Warner Bros. Pictures', 'Heyday Films', 'LuckyChap Entertainment'],
    awards: ['Golden Globe for Best Original Song (Won)', 'Academy Award for Best Original Song (Nominated)'],
    cast: [
      { name: 'Margot Robbie', character: 'Barbie', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=MR' },
      { name: 'Ryan Gosling', character: 'Ken', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=RG' },
      { name: 'America Ferrera', character: 'Gloria', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=AF' },
      { name: 'Kate McKinnon', character: 'Weird Barbie', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=KM' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1517268/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=barbie+movie',
      hulu: 'https://www.hulu.com/movie/barbie',
      disney: null,
      hbo: 'https://www.hbomax.com/movies/barbie',
      paramount: null
    }
  },
  {
    id: 9,
    title: 'Mission: Impossible - Dead Reckoning Part One',
    overview: 'Ethan Hunt and his IMF team embark on their most dangerous mission yet: To track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/mission-impossible-dead-reckoning-et00329481-1731063842.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=missionimpossible',
    genre_ids: [28, 53],
    release_date: '2023-07-12',
    runtime: 163,
    budget: 290000000,
    revenue: 567500000,
    vote_average: 7.6,
    vote_count: 58000,
    language: 'English',
    country: 'United States',
    director: 'Christopher McQuarrie',
    writers: ['Christopher McQuarrie', 'Erik Jendresen'],
    production_companies: ['Paramount Pictures', 'Skydance Media', 'TC Productions'],
    awards: ['Academy Award for Best Sound (Nominated)', 'Golden Globe for Best Motion Picture - Action (Nominated)'],
    cast: [
      { name: 'Tom Cruise', character: 'Ethan Hunt', image: 'https://via.placeholder.com/100x150/9013FE/FFFFFF?text=TC' },
      { name: 'Hayley Atwell', character: 'Grace', image: 'https://via.placeholder.com/100x150/B8E986/FFFFFF?text=HA' },
      { name: 'Ving Rhames', character: 'Luther Stickell', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=VR' },
      { name: 'Simon Pegg', character: 'Benji Dunn', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=SP' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt9603212/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=mission+impossible+dead+reckoning',
      hulu: null,
      paramount: 'https://www.paramountplus.com/movies/mission-impossible-dead-reckoning-part-one/2L7Q7Z8QX8g/'
    }
  },
  {
    id: 10,
    title: 'Everything Everywhere All at Once',
    overview: 'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes and connecting with the lives she could have lived.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/everything-everywhere-all-at-once-et00337077-1675229806.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=everything',
    genre_ids: [28, 12, 35],
    release_date: '2022-03-25',
    runtime: 139,
    budget: 25000000,
    revenue: 103000000,
    vote_average: 7.8,
    vote_count: 92000,
    language: 'English',
    country: 'United States',
    director: 'Daniels',
    writers: ['Daniels'],
    production_companies: ['A24', 'IAC Films', 'AGBO'],
    awards: ['Academy Award for Best Picture (Won)', 'Academy Award for Best Director (Won)', 'Golden Globe for Best Motion Picture - Musical or Comedy (Won)'],
    cast: [
      { name: 'Michelle Yeoh', character: 'Evelyn Wang', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=MY' },
      { name: 'Ke Huy Quan', character: 'Waymond Wang', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=KHQ' },
      { name: 'Jamie Lee Curtis', character: 'Deirdre Beaubeirdra', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=JLC' },
      { name: 'Stephanie Hsu', character: 'Joy Wang / Jobu Tupaki', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=SH' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt6710474/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=everything+everywhere+all+at+once',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null
    }
  },
  {
    id: 11,
    title: 'The Menu',
    overview: 'A couple travels to a coastal island to eat at an exclusive restaurant where the chef has prepared a lavish menu, with some shocking surprises.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/the-menu-et00344821-1668585928.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=menu',
    genre_ids: [18, 27, 53],
    release_date: '2022-11-18',
    runtime: 107,
    budget: 35000000,
    revenue: 78000000,
    vote_average: 7.2,
    vote_count: 45000,
    language: 'English',
    country: 'United States',
    director: 'Mark Mylod',
    writers: ['Seth Reiss', 'Will Tracy'],
    production_companies: ['Searchlight Pictures', 'Hyperobject Industries', 'Gary Sanchez Productions'],
    awards: ['Golden Globe for Best Actor - Motion Picture Musical or Comedy (Nominated)'],
    cast: [
      { name: 'Ralph Fiennes', character: 'Chef Julian Slowik', image: 'https://via.placeholder.com/100x150/9013FE/FFFFFF?text=RF' },
      { name: 'Anya Taylor-Joy', character: 'Margot', image: 'https://via.placeholder.com/100x150/B8E986/FFFFFF?text=ATJ' },
      { name: 'Nicholas Hoult', character: 'Tyler', image: 'https://via.placeholder.com/100x150/4A90E2/FFFFFF?text=NH' },
      { name: 'Hong Chau', character: 'Elsa', image: 'https://via.placeholder.com/100x150/E94B3C/FFFFFF?text=HC' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt9764362/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=the+menu+movie',
      hulu: 'https://www.hulu.com/movie/the-menu',
      disney: null,
      hbo: null,
      paramount: null
    }
  },
  {
    id: 12,
    title: 'The Super Mario Bros. Movie',
    overview: 'A plumber named Mario travels through an underground labyrinth with his brother Luigi, trying to save a captured princess.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/the-super-mario-bros-movie-et00343051-1686571962.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=mario',
    genre_ids: [16, 12, 35, 10751],
    release_date: '2023-04-05',
    runtime: 92,
    budget: 100000000,
    revenue: 1362000000,
    vote_average: 7.1,
    vote_count: 38000,
    language: 'English',
    country: 'United States',
    director: 'Aaron Horvath',
    writers: ['Matthew Fogel'],
    production_companies: ['Universal Pictures', 'Illumination', 'Nintendo'],
    awards: ['Golden Globe for Best Animated Feature Film (Nominated)'],
    cast: [
      { name: 'Chris Pratt', character: 'Mario (voice)', image: 'https://via.placeholder.com/100x150/BD10E0/FFFFFF?text=CP' },
      { name: 'Charlie Day', character: 'Luigi (voice)', image: 'https://via.placeholder.com/100x150/7ED321/FFFFFF?text=CD' },
      { name: 'Anya Taylor-Joy', character: 'Princess Peach (voice)', image: 'https://via.placeholder.com/100x150/D0021B/FFFFFF?text=ATJ' },
      { name: 'Jack Black', character: 'Bowser (voice)', image: 'https://via.placeholder.com/100x150/F8E71C/FFFFFF?text=JB' }
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt6718170/',
    streamingLinks: {
      netflix: 'https://www.netflix.com/search?q=super+mario+bros+movie',
      amazon: 'https://www.amazon.com/s?k=super+mario+bros+movie',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null,
      peacock: 'https://www.peacocktv.com/watch/asset/movies/family/the-super-mario-bros-movie/2L7Q7Z8QX8g/'
    }
  },
  {
    id: 12,
    title: 'The Super Mario Bros. Movie',
    overview: 'A plumber named Mario travels through an underground labyrinth with his brother Luigi.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/the-super-mario-bros-movie-et00343051-1686571962.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=johnwick',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt6718170/',
    streamingLinks: {
      netflix: 'https://www.netflix.com/search?q=super+mario+bros+movie',
      amazon: 'https://www.amazon.com/s?k=super+mario+bros+movie',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null,
      peacock: 'https://www.peacocktv.com/watch/asset/movies/family/the-super-mario-bros-movie/2L7Q7Z8QX8g/'
    }
  },
  {
    id: 13,
    title: 'Cocaine Bear',
    overview: 'An oddball group of cops, criminals, tourists and teens converge in a Georgia forest where a 500-pound black bear goes on a murderous rampage.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/cocaine-bear-et00350570-1679391879.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=missionimpossible',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt14209916/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=cocaine+bear',
      hulu: 'https://www.hulu.com/movie/cocaine-bear'
    }
  },
  {
    id: 14,
    title: 'No Hard Feelings',
    overview: 'On the brink of losing her home, a woman agrees to take a job as a nanny for a wealthy couple\'s summer vacation.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/no-hard-feelings-et00355405-1692787875.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=talktome',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt15671028/',
    streamingLinks: {
      netflix: 'https://www.netflix.com/search?q=no+hard+feelings',
      amazon: 'https://www.amazon.com/s?k=no+hard+feelings',
      hulu: null
    }
  },
  {
    id: 15,
    title: 'Talk to Me',
    overview: 'When a group of friends discover how to conjure spirits using an embalmed hand, they become hooked on the new thrill.',
    poster_path: '/kdPMUMJzyYAc4roD52qavX0nLIC.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=mario',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt10638522/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=talk+to+me+movie',
      hulu: 'https://www.hulu.com/movie/talk-to-me'
    }
  },
  {
    id: 16,
    title: 'Dungeons & Dragons: Honor Among Thieves',
    overview: 'A charming thief and a band of unlikely adventurers undertake an epic heist to retrieve a lost relic.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/dungeons-and-dragons-honor-among-thieves-et00347887-1684481182.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=nohardfeelings',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt2906216/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=dungeons+dragons+honor+among+thieves',
      hulu: null
    }
  },
  {
    id: 17,
    title: 'The Little Mermaid',
    overview: 'A young mermaid makes a deal with a sea witch to trade her beautiful voice for human legs.',
    poster_path: '/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=cocainebear',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt5971474/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=the+little+mermaid+movie',
      hulu: null,
      disney: 'https://www.disneyplus.com/movies/the-little-mermaid/1fLxC4tPgvqL',
      hbo: null,
      paramount: null
    }
  },
  {
    id: 18,
    title: 'Wonka',
    overview: 'A young Willy Wonka embarks on a magical adventure in a world of colorful characters.',
    poster_path: '/qhb1qOilapbapxWQn9jtRCMwXJF.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=tetris',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt6166392/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=wonka+movie',
      hulu: null
    }
  },
  {
    id: 19,
    title: 'Poor Things',
    overview: 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.',
    poster_path: '/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=dnd',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt14230458/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=poor+things+movie',
      hulu: null
    }
  },
  {
    id: 20,
    title: 'Anyone But You',
    overview: 'After an amazing first date, Bea and Ben\'s fiery attraction turns ice cold - until they find themselves unexpectedly reunited.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/anyone-but-you-et00373727-1708337969.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=antman',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt26047818/',
    streamingLinks: {
      netflix: 'https://www.netflix.com/search?q=anyone+but+you',
      amazon: 'https://www.amazon.com/s?k=anyone+but+you',
      hulu: null
    }
  },
  {
    id: 21,
    title: 'The Conjuring',
    overview: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/the-conjuring-et00014420-1762865628.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=conjuring',
    genre_ids: [27],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt1457767/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=the+conjuring',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null
    }
  },
  {
    id: 22,
    title: 'Hereditary',
    overview: 'A grieving family is haunted by tragic and disturbing occurrences.',
    poster_path: 'https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/hereditary-et00071661-27-02-2018-02-55-17.jpg',
    backdrop_path: 'https://picsum.photos/1200/800?random=hereditary',
    genre_ids: [27],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    imdbLink: 'https://www.imdb.com/title/tt7784604/',
    streamingLinks: {
      netflix: null,
      amazon: 'https://www.amazon.com/s?k=hereditary',
      hulu: null,
      disney: null,
      hbo: null,
      paramount: null,
      peacock: null
    }
  }
];

export const mockTrending = { data: { results: [
  mockMovies[0], // Spider-Man: No Way Home
  mockMovies[1], // Dune
  mockMovies[2], // Top Gun: Maverick
  mockMovies[3], // The Batman
  mockMovies[4], // Black Panther: Wakanda Forever
  mockMovies[39], // Avatar: The Last Airbender
  mockMovies[40]  // The Witcher
] } };
export const mockTopRated = { data: { results: [
  mockMovies[5], // Guardians of the Galaxy Vol. 3
  mockMovies[6], // Oppenheimer
  mockMovies[7], // Barbie
  mockMovies[8], // Mission: Impossible - Dead Reckoning Part One
  mockMovies[9]  // Everything Everywhere All at Once
] } };
export const mockActionMovies = { data: { results: [
  mockMovies[10], // The Menu
  mockMovies[11], // The Super Mario Bros. Movie
  mockMovies[12], // Cocaine Bear
  mockMovies[13], // No Hard Feelings
  mockMovies[14], // Talk to Me
  mockMovies[15]  // Dungeons & Dragons: Honor Among Thieves
] } };
export const mockComedyMovies = { data: { results: [
  mockMovies[16], // The Little Mermaid
  mockMovies[17], // Wonka
  mockMovies[18], // Poor Things
  mockMovies[19]  // Anyone But You
] } };
export const mockHorrorMovies = { data: { results: [
  mockMovies[14], // Talk to Me (horror)
  mockMovies[12], // Cocaine Bear (horror-comedy)
  mockMovies[20], // The Conjuring
  mockMovies[21], // Hereditary
  mockMovies[22], // Get Out
  mockMovies[23], // The Shining
  mockMovies[24], // It
  mockMovies[25], // A Quiet Place
  mockMovies[26], // The Texas Chain Saw Massacre
  mockMovies[27]  // Psycho
] } };
export const mockRomanceMovies = { data: { results: [
  mockMovies[19], // Anyone But You (romance)
  mockMovies[13], // No Hard Feelings (romantic comedy)
  mockMovies[28], // The Notebook
  mockMovies[29], // La La Land
  mockMovies[30], // Crazy Rich Asians
  mockMovies[31], // Pride & Prejudice
  mockMovies[32], // To All the Boys I've Loved Before
  mockMovies[33]  // Wonka
] } };
export const mockDocumentaries = { data: { results: [
  mockMovies[6],  // Oppenheimer (historical drama)
  mockMovies[34], // Free Solo
  mockMovies[35], // The Social Dilemma
  mockMovies[36], // Won't You Be My Neighbor?
  mockMovies[37], // Three Identical Strangers
  mockMovies[38]  // RBG
] } };















