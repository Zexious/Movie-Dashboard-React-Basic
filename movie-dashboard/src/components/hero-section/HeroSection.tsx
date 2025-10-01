import React, { useState, useEffect } from 'react';
import './HeroSection.css';
import { getTopRatedMovie, getGenres } from '../../services/api';
import { Movie } from '../../model/movie';
import { Genres } from '../../model/genres';
import BadgesVoteAverage from '../badges-vote-average/BadgesVoteAverage';

const HeroSection: React.FC = () => {
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [genresList, setGenres] = useState<Genres[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [prevBackdrop, setPrevBackdrop] = useState<string | null>(null);

  const topRatedHero = topRated[currentIndex];

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const { topRatedMovie: topRated } = await getTopRatedMovie();
        const filteredTopRated = topRated.filter(movie => !movie.adult);
        setTopRated(filteredTopRated);
        console.log('swiper-movies top_rated: ', filteredTopRated);
      } catch (err) {
        console.error('Failed to load top rated movies:', err);
      }
    };

    const fetchGenresMovie = async () => {
      try {
        const { genres } = await getGenres('movie');
        setGenres(genres);
        console.log('swiper-movies genres: ', genres);
      } catch (err) {
        console.error('Failed to load genres movies:', err);
      }
    };

    fetchTopRated();
    fetchGenresMovie();
  }, []);

  useEffect(() => {
    if (topRated.length === 0) return;

    const fadeOutTimeout = setTimeout(() => setFade(false), 3000);
    const changeTimeout = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % topRated.length);
      setFade(true);
    }, 4000);

    return () => {
      clearTimeout(fadeOutTimeout);
      clearTimeout(changeTimeout);
    };
  }, [currentIndex, topRated]);

  useEffect(() => {
    if (!topRatedHero?.backdrop) return;

    const img = new Image();
    const newBackdrop = `https://image.tmdb.org/t/p/original${topRatedHero.backdrop}`;
    img.src = newBackdrop;

    img.onload = () => {
      setPrevBackdrop(newBackdrop);
    };
  }, [currentIndex, topRatedHero]);

  const voteAverage = topRatedHero?.voteAverage ?? 10;
  const displayTitle = topRatedHero?.title ?? 'Top Rated Movie';
  const displayPoster = topRatedHero?.poster ?? '';
  const displayGenres = topRatedHero?.genreIds ?? [];
  const displayReleaseDate = topRatedHero?.releaseDate ?? 'Coming Soon';

  return (
    <div className="hero">
      <div
        className={`hero-bg ${fade ? 'fade-in' : 'fade-out'}`}
        style={{ backgroundImage: `url(${prevBackdrop})` }}
      />
      <div className="hero-overlay" />
      <div className="left-hero">
        <h1>Welcome to SYMovie</h1>
        <p>Track and explore top-rated movies, see details, and more!</p>
      </div>

      <div className={`right-hero ${fade ? 'fade-in' : 'fade-out'}`}>
        <div className="top-rated-card">
          <img
            loading="lazy"
            className="poster w-full"
            src={
              displayPoster
                ? `https://media.themoviedb.org/t/p/w220_and_h330_face/${displayPoster}`
                : '/placeholder-image.jpg'
            }
            srcSet={
              displayPoster
                ? `https://media.themoviedb.org/t/p/w220_and_h330_face/${displayPoster} 1x,https://media.themoviedb.org/t/p/w440_and_h660_face/${displayPoster} 2x`
                : undefined
            }
            alt={displayTitle}
          />

          <BadgesVoteAverage vote={{ voteAverage }} />

          <h3>{displayTitle}</h3>

          <div className="top-rated-genres">
            {displayGenres
              .map(id => genresList.find(g => g.id === id)?.name)
              .filter(Boolean)
              .map(name => (
                <span key={name} className="genre-badge">{name}</span>
              ))}
          </div>

          <p>
            ({displayReleaseDate}) - ⭐ {voteAverage}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
