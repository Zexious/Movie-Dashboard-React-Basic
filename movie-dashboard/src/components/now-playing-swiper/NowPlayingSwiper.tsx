import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import './NowPlayingSwiper.css';

import { getNowPlayingMovie } from '../../services/api';
import { Movie } from '../../model/movie';
import BadgesVoteAverage from '../badges-vote-average/BadgesVoteAverage';
import { formatReleaseDate } from '../../utils/dateFormat';

const NowPlayingSwiper: React.FC = () => {
  const [nowPlayingMovie, setNowPlaying] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchNowPlayingMovie = async () => {
      try {
        const { nowPlayingMovie } = await getNowPlayingMovie();
        setNowPlaying(nowPlayingMovie);
        console.log('swiper-movies now_playing: ', nowPlayingMovie);
      } catch (err) {
        console.error('Failed to load now playing movies:', err);
      }
    };

    fetchNowPlayingMovie();
  }, []);

  return (
    <div className="now-playing-swiper">
  <h2>Now Playing</h2>
  <p>Showing movies</p>

  <div className="swiper-wrapper-container">
    <Swiper
      spaceBetween={20}
      slidesPerView={5}
      loop={true}
      autoplay={{ delay: 3000 }}
      breakpoints={{
        640: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 7 },
      }}
    >
      {nowPlayingMovie.map((movie) => (
        <SwiperSlide key={`${movie.id}-${movie.title}`}>
          <div className="movie-card">
            <img
              loading="lazy"
              className="poster"
              src={
                movie.title
                  ? `https://media.themoviedb.org/t/p/w220_and_h330_face/${movie.poster}`
                  : '/placeholder-image.jpg'
              }
              srcSet={
                movie.title
                  ? `https://media.themoviedb.org/t/p/w220_and_h330_face/${movie.poster} 1x,https://media.themoviedb.org/t/p/w440_and_h660_face/${movie.poster} 2x`
                  : undefined
              }
              alt={movie.title}
            />
            <div className="now-playing-badges">
              <BadgesVoteAverage vote={{ voteAverage: movie.voteAverage }} />
            </div>
            <h3>{movie.title}</h3>
            <p className="date-and-vote">
              {formatReleaseDate(movie.releaseDate)} - ⭐ {movie.voteAverage}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

    {/* Blurs */}
    <div className="swiper-blur-left"></div>
    <div className="swiper-blur-right"></div>
  </div>
</div>

  );
};

export default NowPlayingSwiper;
