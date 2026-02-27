import { Movie, MovieDetails, Language, ActorDetails } from '../types';

const API_KEY = (import.meta as any).env.VITE_TMDB_API_KEY || '1f23fb4a1c425eb17eb3822b4b9b5f00';
const BASE_URL = 'https://api.themoviedb.org/3';

export const getImageUrl = (path: string, size: string = 'w500') => {
  if (!path) return `https://picsum.photos/seed/${Math.random()}/500/750?blur=2`;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const tmdbService = {
  getImageUrl,
  async fetchTrending(lang: Language, page: number = 1): Promise<{ results: Movie[]; total_pages: number }> {
    const response = await fetch(`${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=${lang}&page=${page}`);
    const data = await response.json();
    return { results: data.results, total_pages: data.total_pages };
  },

  async fetchTopRated(lang: Language, type: 'movie' | 'tv', page: number = 1): Promise<{ results: Movie[]; total_pages: number }> {
    const response = await fetch(`${BASE_URL}/${type}/top_rated?api_key=${API_KEY}&language=${lang}&page=${page}`);
    const data = await response.json();
    return { 
      results: data.results.map((item: any) => ({ ...item, media_type: type })),
      total_pages: data.total_pages 
    };
  },

  async fetchByGenre(lang: Language, type: 'movie' | 'tv', genreId: number, page: number = 1): Promise<{ results: Movie[]; total_pages: number }> {
    const response = await fetch(`${BASE_URL}/discover/${type}?api_key=${API_KEY}&with_genres=${genreId}&language=${lang}&page=${page}`);
    const data = await response.json();
    return { 
      results: data.results.map((item: any) => ({ ...item, media_type: type })),
      total_pages: data.total_pages 
    };
  },

  async search(lang: Language, query: string, page: number = 1): Promise<{ results: any[]; total_pages: number }> {
    const response = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=${lang}&page=${page}`);
    const data = await response.json();
    return { results: data.results, total_pages: data.total_pages };
  },

  async fetchDetails(lang: Language, type: 'movie' | 'tv', id: number): Promise<MovieDetails> {
    const append = type === 'movie' ? 'credits,videos,release_dates,images' : 'credits,videos,content_ratings,images';
    const response = await fetch(`${BASE_URL}/${type}/${id}?api_key=${API_KEY}&language=${lang}&append_to_response=${append}&include_image_language=en,null`);
    const data = await response.json();
    
    if (!data.overview && lang !== 'en') {
      const enRes = await fetch(`${BASE_URL}/${type}/${id}?api_key=${API_KEY}&language=en`);
      const enData = await enRes.json();
      data.overview = enData.overview;
    }
    
    return data;
  },

  async fetchRecommendations(lang: Language, type: 'movie' | 'tv', id: number): Promise<Movie[]> {
    const response = await fetch(`${BASE_URL}/${type}/${id}/recommendations?api_key=${API_KEY}&language=${lang}`);
    const data = await response.json();
    return data.results.map((item: any) => ({ ...item, media_type: type }));
  },

  async fetchActorDetails(lang: Language, id: number): Promise<ActorDetails> {
    const response = await fetch(`${BASE_URL}/person/${id}?api_key=${API_KEY}&language=${lang}&append_to_response=images,combined_credits`);
    const data = await response.json();

    if (!data.biography && lang !== 'en') {
      const enRes = await fetch(`${BASE_URL}/person/${id}?api_key=${API_KEY}&language=en`);
      const enData = await enRes.json();
      data.biography = enData.biography;
    }

    return data;
  }
};
