import React, { useEffect, useState } from 'react';
import { PopularMovieTv } from '../../model/popular';
import { getPopularMovieOrTv } from '../../services/api';
import RankingBox from './ranking-box/RankingBox';
import "./ListRankingHome.css";

const ListRankingHome: React.FC = () => {
  const [topAll, setTopAll] = useState<(PopularMovieTv & { type: 'movie' | 'tv' })[]>([]);
  const [topMovies, setTopMovies] = useState<(PopularMovieTv & { type: 'movie' })[]>([]);
  const [topTv, setTopTv] = useState<(PopularMovieTv & { type: 'tv' })[]>([]);

  useEffect(() => {
    const fetchPopularMovieTvSeries = async () => {
      try {
        const { items: popularMovies } = await getPopularMovieOrTv('movie');
        const { items: popularTv } = await getPopularMovieOrTv('tv');

        const topMovies = popularMovies
          .slice(0, 20)
          .map((item) => ({ ...item, type: 'movie' as const }));

        const topTv = popularTv
          .slice(0, 20)
          .map((item) => ({ ...item, type: 'tv' as const }));

        const topAll = [...topMovies, ...topTv]
          .sort((a, b) => b.popularity - a.popularity)
          .slice(0, 20);

        setTopAll(topAll);
        setTopMovies(topMovies);
        setTopTv(topTv);

        console.log('Top All:', topAll);
        console.log('Top Movie:', topMovies);
        console.log('Top TV:', topTv);
      } catch (err) {
        console.error('Failed to load popular movie/tv data:', err);
      }
    };

    fetchPopularMovieTvSeries();
  }, []);

  return (
    <div className="ranking-box-list">
      <RankingBox title="🔥 Top All" items={topAll} />
      <RankingBox title="🎬 Top Movies" items={topMovies} />
      <RankingBox title="📺 Top TV Shows" items={topTv} />
    </div>
  );
};

export default ListRankingHome;