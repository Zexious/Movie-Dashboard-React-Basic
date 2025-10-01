export interface PopularMovieTvResponse {
  items: PopularMovieTv[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface PopularMovieTv {
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  id: number;
  name?: string;
  title?: string;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  video?: boolean;
  vote_average: number;
  vote_count: number;
  type: string;
}

export interface DiscoverPopularMovieTvOptions {
  page?: number;
  sort_by?: string;
  language?: string;
  include_adult?: boolean;
}

export interface TrendingAllMovieTvResponse {
  items: TrendingAllMovieTv[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface TrendingAllMovieTv {
  backdrop: string | null;
  first_air_date: string;
  genre_ids: number[];
  id: number;
  media_type?: string;
  name?: string;
  title?: string;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster: string | null;
  video?: boolean;
  vote_average: number;
  vote_count: number;
  type: string;
}

export interface TrendingAllMovieTvOptions {
  page?: number;
  sort_by?: string;
  language?: string;
  include_adult?: boolean;
}
