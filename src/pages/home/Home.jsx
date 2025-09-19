import React, { useEffect } from 'react';
import Header from '../../components/shared/Header';
import HeroSection from './components/HeroSection';
import ContinueWatching from './components/ContinueWatching';
import TopRated from './components/TopRated';
import TrendingFilms from './components/TrendingFilms';
import NewReleases from './components/NewReleases';
import Footer from '../../components/shared/Footer';
import useMockMovieData from './hooks/mockMovieData';
import { useContext } from 'react';
import { useAuthContext } from '../../components/AuthProvider';

const Home = () => {
  const movieData = useMockMovieData();
  const { isAuthenticated, user } = useAuthContext();

  useEffect(() => {
    console.log('movieData:', movieData.movies);
  }, [movieData.movies]);

  useEffect(() => {
    console.log('isAuthenticated:', isAuthenticated, 'username:', user?.username);
  }, [isAuthenticated, user?.username]);

  return (
    <div className="bg-[#181A1C] text-white font-[Lato] min-h-screen">
      <Header />
      <HeroSection />
      <ContinueWatching items={movieData.movies} />
      <TopRated items={movieData.movies} />
      <TrendingFilms items={movieData.movies} />
      <NewReleases items={movieData.movies} />
      <Footer />
    </div>
  );
};

export default Home;
