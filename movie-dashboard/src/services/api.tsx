import axios from 'axios';
import {
  Movie,
  NowPlayingMovieResponse,
  TopRatedMovieResponse,
  DiscoverMovieOptions
} from '../model/movie';
import { Genres, GenresResponse } from '../model/genres';
import { DiscoverPopularMovieTvOptions, PopularMovieTv, PopularMovieTvResponse, TrendingAllMovieTv, TrendingAllMovieTvOptions, TrendingAllMovieTvResponse } from '../model/popular';
import { VideoApiResponse, VideoResult } from '../model/video';

const API_TOKEN = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
    accept: 'application/json',
  },
});

let cachedGenres: Genres[] | null = null;
let pendingFetch: Promise<GenresResponse> | null = null;

export const getGenres = async (type: 'movie' | 'tv'): Promise<GenresResponse> => {
  if (cachedGenres) return { genres: cachedGenres };

  if (pendingFetch) return pendingFetch;

  pendingFetch = (async () => {
    try {
      const { data } = await api.get(`/genre/${type}/list`);
      const genres = data.genres.map((genre: any) => ({
        id: genre.id,
        name: genre.name,
      }));
      cachedGenres = genres;
      return { genres };
    } catch (error) {
      console.error('Error fetching genres:', error);
      throw error;
    } finally {
      pendingFetch = null;
    }
  })();

  return pendingFetch;
};

export const getNowPlayingMovie = async (
  options: DiscoverMovieOptions = {}
): Promise<NowPlayingMovieResponse> => {
  const {
    page = 1,
    sort_by = 'popularity.desc',
    include_adult = false,
    include_video = false,
    language = 'en-US',
    with_release_type = [2, 3],
    release_date_gte,
    release_date_lte,
  } = options;

  const params = new URLSearchParams({
    page: String(page),
    sort_by,
    include_adult: String(include_adult),
    include_video: String(include_video),
    language,
    with_release_type: with_release_type.join('|'),
  });

  if (release_date_gte) params.append('release_date.gte', release_date_gte);
  if (release_date_lte) params.append('release_date.lte', release_date_lte);

  const { data } = await api.get(`/discover/movie?${params.toString()}`);
  const nowPlayingMovie: Movie[] = data.results.map((movie: any) => ({
    id: movie.id,
    title: movie.title,
    releaseDate: movie.release_date,
    overview: movie.overview,
    poster: movie.poster_path,
    video: movie.video,
    backdrop: movie.backdrop_path,
    voteAverage: movie.vote_average,
    genreIds: movie.genre_ids,
    popularity: movie.popularity,
  }));

  return {
    nowPlayingMovie,
    page: data.page,
    totalPages: data.total_pages,
  };  
};

export const getTopRatedMovie = async (): Promise<TopRatedMovieResponse> => {
  const { data } = await api.get('/movie/top_rated');

  const topRatedMovie: Movie[] = data.results.map((movie: any) => ({
    id: movie.id,
    title: movie.title,
    releaseDate: movie.release_date,
    overview: movie.overview,
    poster: movie.poster_path,
    backdrop: movie.backdrop_path,
    video: movie.video,
    voteAverage: movie.vote_average,
    voteCount: movie.vote_count,
    genreIds: movie.genre_ids,
    originalLanguage: movie.original_language,
    popularity: movie.popularity,
    adult: movie.adult,
  }));

  return {
    topRatedMovie,
    dates: data.dates ?? null,
    page: data.page,
    totalPages: data.total_pages,
  };
};

export const getPopularMovieOrTv = async (
  type: 'movie' | 'tv',
  options: DiscoverPopularMovieTvOptions = {}
): Promise<PopularMovieTvResponse> => {
  const {
    page = 1,
    sort_by = 'popularity.desc',
    language = 'en-US',
    include_adult = false,
  } = options;

  const params = new URLSearchParams({
    page: String(page),
    sort_by,
    language,
    include_adult: String(include_adult),
  });

  const { data } = await api.get(`/discover/${type}?${params.toString()}`);

  const items: PopularMovieTv[] = data.results.map((item: any) => ({
    id: item.id,
    name: type === 'movie' ? item.title : item.name,
    overview: item.overview,
    poster: item.poster_path,
    backdrop: item.backdrop_path,
    video: item.video,
    voteAverage: item.vote_average,
    voteCount: item.vote_count,
    genreIds: item.genre_ids,
    originalLanguage: item.original_language,
    popularity: item.popularity,
    originCountry: item.origin_country ?? [],
  }));

  return {
    items,
    page: data.page,
    total_pages: data.total_pages,
    total_results: data.total_results,
  };
};

export const getTrending = async (
  type: 'all' | 'movie' | 'tv', time: 'day' | 'week',
  options: TrendingAllMovieTvOptions = {}
): Promise<TrendingAllMovieTvResponse> => {
  const {
    page = 1,
    sort_by = 'popularity.desc',
    language = 'en-US',
    include_adult = false,
  } = options;

  const params = new URLSearchParams({
    page: String(page),
    sort_by,
    language,
    include_adult: String(include_adult),
  });

  const { data } = await api.get(`/trending/${type}/${time}?${params.toString()}`);

  const items: TrendingAllMovieTv[] = data.results.map((item: any) => ({
    id: item.id,
    name: item.title ?? item.name,
    overview: item.overview,
    poster: item.poster_path,
    backdrop: item.backdrop_path,
    media_type: item.media_type,
    video: item.video,
    voteAverage: item.vote_average,
    voteCount: item.vote_count,
    genreIds: item.genre_ids,
    originalLanguage: item.original_language,
    popularity: item.popularity,
    originCountry: item.origin_country ?? [],
  }));

  return {
    items,
    page: data.page,
    total_pages: data.total_pages,
    total_results: data.total_results,
  };
};


export const getVideo = async (
  type: 'movie' | 'tv',
  id: string
): Promise<VideoApiResponse> => {
  const { data } = await api.get(`/${type}/${id}/videos`);

  const results: VideoResult[] = data.results.map((item: any) => ({
    iso_639_1: item.iso_639_1,
    iso_3166_1: item.iso_3166_1,
    name: item.name,
    key: item.key,
    site: item.site,
    size: item.size,
    type: item.type,
    official: item.official,
    published_at: item.published_at,
    id: item.id,
  }));
  
  return {
    id: data.id,
    results,
  };
};