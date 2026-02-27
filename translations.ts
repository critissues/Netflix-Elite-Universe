export interface Movie {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  media_type: 'movie' | 'tv';
  genre_ids: number[];
}

export interface MovieDetails extends Movie {
  genres: { id: number; name: string }[];
  runtime?: number;
  episode_run_time?: number[];
  tagline: string;
  credits: {
    cast: Actor[];
  };
  videos: {
    results: Video[];
  };
  images?: {
    backdrops: { file_path: string }[];
    posters: { file_path: string }[];
  };
  release_dates?: {
    results: {
      iso_3166_1: string;
      release_dates: { certification: string }[];
    }[];
  };
  content_ratings?: {
    results: {
      iso_3166_1: string;
      rating: string;
    }[];
  };
}

export interface ActorDetails {
  id: number;
  name: string;
  biography: string;
  birthday: string;
  deathday: string | null;
  place_of_birth: string;
  profile_path: string;
  known_for_department: string;
  images?: {
    profiles: { file_path: string }[];
  };
  combined_credits?: {
    cast: Movie[];
  };
}

export interface Actor {
  id: number;
  name: string;
  character: string;
  profile_path: string;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export type Language = 'el' | 'en' | 'de' | 'sq';

export interface Translation {
  play: string;
  info: string;
  trending: string;
  topRated: string;
  movies: string;
  series: string;
  search: string;
  cast: string;
  trailers: string;
  genres: string;
  year: string;
  rating: string;
  noResults: string;
  recommendations: string;
  born: string;
  died: string;
  age: string;
  trivia: string;
  backHome: string;
  loadMore: string;
  sortBy: string;
  newest: string;
  oldest: string;
  gridSize: string;
  viewMode: string;
  grid: string;
  list: string;
  actors: string;
  gallery: string;
}
