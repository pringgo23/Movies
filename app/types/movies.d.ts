export interface MovieSlide {
  id: string | number;
  title: string;
  poster: string;
  rating: number | string;
  year: number | string;
  genre: string;
  description: string;
}

export interface Movie {
  id: number | string;
  title: string;
  year: number | string;
  posterUrl: string;
  rating: number;
  genre: string;
}
