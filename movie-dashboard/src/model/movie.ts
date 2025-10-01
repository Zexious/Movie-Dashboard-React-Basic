import { DatesRange } from '../model/date-range';

export interface DiscoverMovieOptions {
  page?: number;
  sort_by?: string;
  include_adult?: boolean;
  include_video?: boolean;
  language?: string;
  with_release_type?: number[];
  release_date_gte?: string;
  release_date_lte?: string;
}
export interface NowPlayingMovieResponse {
  nowPlayingMovie: Movie[];
  dates?: DatesRange;
  page: number;
  totalPages: number;
}

export interface TopRatedMovieResponse {
  topRatedMovie: Movie[];
  dates: DatesRange;
  page: number;
  totalPages: number;
}

export interface Movie {
    id: number;
    title: string;
    releaseDate: string;
    overview: string;
    poster: string;
    backdrop: string;
    voteAverage: number;
    genreIds: number[];
    adult?: boolean;
    voteCount?: number;
    originalLanguage?: string;
    popularity?: number;
    video?: boolean;
  }