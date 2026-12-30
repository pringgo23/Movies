export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  rating: number | null;
  genre: string;
  year: string;
}

export interface TmdbMovie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path?: string;
  overview?: string;
  release_date?: string;
  genre_ids?: number[];
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  adult?: boolean;
  original_language?: string;
  original_title?: string;
  video?: boolean;
}

export interface TmdbDiscoverResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbGenreResponse {
  genres: TmdbGenre[];
}

export interface ResponseTopMovies {
  page: number;
  results: TmdbMovie[];
}

export function mapTmdbMovieToCard(item: TmdbMovie): Movie {
  return {
    id: item.id,
    title: item.title,
    posterUrl: item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : "/images/no-poster.png", // fallback lokal jika null
    rating: typeof item.vote_average === "number" ? item.vote_average : null,
    genre:
      item.genre_ids
        ?.map((id) => GENRE_MAP[id])
        .filter(Boolean)
        .slice(0, 2)
        .join(", ") || "General",
    year: item.release_date ? item.release_date.slice(0, 4) : "-",
  };
}
