# Movie Discovery and Wishlist Web Application

A React web app for discovering popular movies, wishlisting movies, and searching for movies by title.
Movie information is provided by [The Movie Database (TMBD)]
(https://www.themoviedb.org/).

## Features

- Browse popular movies
- Wishlist your favorite movies
- Search for movies by title
- View movie posters

## Built with

- React
- Vite
- TMBD API

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- TMBD API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ajmalk-tech/movie-discovery-web-application.git
   cd movie-discovery-web-application

2. Install dependencies

   ```bash
   npm install

3. Create a local `.env` file using the variable name shown in `.env.example`, then add you TMBD API key.

4. Start the development server:
   
   ```bash
   npm run dev

5. Open the local URL shown in the terminal.

## TMBD API Key

**TMBD API key required:** Create your own API key in your TMBD account settings and add it to your local configuration before running the app. See `.env.example` for variable name.

Keep your actual key private and do not commit your `.env` file. This browser-based app uses the key in the frontend requests, so the key may still be visible to users in a deployed app. A backend is needed to keep a key truly private

## Acknowledgements

* Movie data and Image from [TMDB](https://www.themoviedb.org/)

This product uses the TMBD API but is not endorsed or certified by TMBD

## License

No license has been specified yet

