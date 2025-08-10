const axios = require('axios');

class TMDBService {
  constructor() {
    this.apiKey = process.env.TMDB_API_KEY;
    this.baseURL = process.env.TMDB_BASE_URL;
    this.imageBaseURL = process.env.TMDB_IMAGE_BASE_URL;
  }

  // Get popular movies
  async getPopularMovies(page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/movie/popular`, {
        params: {
          api_key: this.apiKey,
          page: page,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch popular movies: ${error.message}`);
    }
  }

  // Get top rated movies
  async getTopRatedMovies(page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/movie/top_rated`, {
        params: {
          api_key: this.apiKey,
          page: page,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch top rated movies: ${error.message}`);
    }
  }

  // Get movie by ID
  async getMovieById(movieId) {
    try {
      const response = await axios.get(`${this.baseURL}/movie/${movieId}`, {
        params: {
          api_key: this.apiKey,
          language: 'en-US',
          append_to_response: 'credits,videos,images,recommendations'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch movie details: ${error.message}`);
    }
  }

  // Search movies
  async searchMovies(query, page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/search/movie`, {
        params: {
          api_key: this.apiKey,
          query: query,
          page: page,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to search movies: ${error.message}`);
    }
  }

  // Get movies by genre
  async getMoviesByGenre(genreId, page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/discover/movie`, {
        params: {
          api_key: this.apiKey,
          with_genres: genreId,
          page: page,
          language: 'en-US',
          sort_by: 'popularity.desc'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch movies by genre: ${error.message}`);
    }
  }

  // Get upcoming movies
  async getUpcomingMovies(page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/movie/upcoming`, {
        params: {
          api_key: this.apiKey,
          page: page,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch upcoming movies: ${error.message}`);
    }
  }

  // Get movie genres
  async getGenres() {
    try {
      const response = await axios.get(`${this.baseURL}/genre/movie/list`, {
        params: {
          api_key: this.apiKey,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch genres: ${error.message}`);
    }
  }

  // Get movie recommendations
  async getMovieRecommendations(movieId, page = 1) {
    try {
      const response = await axios.get(`${this.baseURL}/movie/${movieId}/recommendations`, {
        params: {
          api_key: this.apiKey,
          page: page,
          language: 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch movie recommendations: ${error.message}`);
    }
  }

  // Get image URL
  getImageURL(path, size = 'w500') {
    if (!path) return null;
    return `${this.imageBaseURL}/${size}${path}`;
  }

  // Transform TMDB movie data to your format
  transformMovieData(tmdbMovie) {
    return {
      tmdb_id: tmdbMovie.id,
      title: tmdbMovie.title,
      overview: tmdbMovie.overview,
      poster_path: tmdbMovie.poster_path,
      backdrop_path: tmdbMovie.backdrop_path,
      release_date: tmdbMovie.release_date,
      vote_average: tmdbMovie.vote_average,
      vote_count: tmdbMovie.vote_count,
      popularity: tmdbMovie.popularity,
      genre_ids: tmdbMovie.genre_ids || [],
      adult: tmdbMovie.adult,
      video: tmdbMovie.video,
      original_language: tmdbMovie.original_language,
      original_title: tmdbMovie.original_title
    };
  }
}

module.exports = new TMDBService();
