# Cinimax 🎥 - Movie Streaming Web App

A fully functional movie streaming application built with React, featuring movie data, trailers, user authentication, movie browsing, search functionality, and a watchlist.

## Features

- **Real Movie Data**: Integrated with TMDB API for authentic movie information
- **Official Trailers**: Plays real YouTube trailers from movie studios
- **User Authentication**: Login and signup functionality
- **Home Page**: Featured banner and categorized movie rows
- **Browse Movies**: Explore movies by categories (Trending, Top Rated, Action, Comedy, etc.)
- **Advanced Search**: Find movies by title with real-time results
- **Movie Details**: Detailed view with official trailers and streaming links
- **Watchlist**: Add and manage favorite movies
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- React 19
- React Router DOM
- Styled Components
- Axios (for API calls)
- TMDB API (The Movie Database)
- YouTube API (for official trailers)
- Firebase (for authentication - mock implementation)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up TMDB API Key:
   - Go to [TMDB Website](https://www.themoviedb.org/settings/api)
   - Create a free account and request an API key
   - Copy `.env` file and add your API key:
   ```
   REACT_APP_TMDB_API_KEY=your_actual_api_key_here
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Login/Signup**: Create an account or login with existing credentials
2. **Browse Movies**: Scroll through different categories on the home page
3. **Search**: Use the search bar to find specific movies
4. **Watch Trailers**: Click on movie cards to view details and play official trailers
5. **Add to Watchlist**: Hover over movie cards and click "My List"
6. **Streaming Links**: Access movies on various platforms (Netflix, Amazon, Hulu, etc.)

## API Integration

### TMDB (The Movie Database)
- **Trending Movies**: Real-time trending movies
- **Top Rated**: Highest rated movies
- **Genre-based Browsing**: Action, Comedy, Horror, Romance, Documentaries
- **Search Functionality**: Real movie search
- **Movie Details**: Complete movie information
- **Official Trailers**: YouTube integration for studio trailers

### YouTube Integration
- Official movie trailers from studios
- High-quality video playback
- Responsive video player

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation and search
│   ├── Banner.js          # Featured movie banner
│   ├── MovieCard.js       # Individual movie cards
│   └── Row.js             # Movie row component
├── pages/
│   ├── Home.js            # Main browsing page
│   ├── Browse.js          # Category browsing
│   ├── Search.js          # Search results page
│   ├── MovieDetails.js    # Movie detail with trailer
│   ├── Login.js           # Authentication
│   └── Watchlist.js       # User's saved movies
├── services/
│   └── tmdb.js            # TMDB API integration
└── utils/
    └── requests.js        # API request helpers
```

## Features in Detail

### Real Movie Streaming
- **Authentic Data**: All movie information from TMDB
- **Official Trailers**: Studio-approved YouTube trailers
- **Streaming Platforms**: Links to Netflix, Amazon Prime, Hulu, Disney+, HBO Max, Paramount+, Peacock
- **High-Quality Images**: Official movie posters and backdrops

### Advanced Search
- Real-time search with TMDB API
- Movie title matching
- Instant results display

### Watchlist Management
- Add/remove movies from personal list
- Persistent storage with localStorage
- Quick access to saved movies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. Please respect copyright laws and use official APIs appropriately.
3. Uncomment the real API calls in the components

## Project Structure

```
src/
├── components/
│   ├── Header.js
│   ├── Banner.js
│   ├── Row.js
│   └── MovieCard.js
├── pages/
│   ├── Home.js
│   ├── Browse.js
│   ├── MovieDetails.js
│   ├── Search.js
│   ├── Login.js
│   └── Watchlist.js
├── services/
│   └── tmdb.js
├── utils/
└── App.js
```

## Contributing

Feel free to contribute to this project by submitting issues or pull requests.

## License

This project is for educational purposes only.
