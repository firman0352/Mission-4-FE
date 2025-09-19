import { useState, useEffect } from 'react';
import * as moviesService from '../../../services/api/movies';

export const useMockMovieData = () => {

  const [movieData, setMovieData] = useState({
    movies: [],
  });

useEffect(() => {
    const fetchMovieData = async () => {
      try {
  const data = await moviesService.getMovies();
  setMovieData({ movies: data });
      } catch (error) {
        console.error('Error fetching movie data:', error);
      }
    };
    fetchMovieData();
  }, []);


  return movieData;
};

export default useMockMovieData;
