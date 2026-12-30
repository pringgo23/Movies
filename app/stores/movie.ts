import type { TmdbGenreResponse } from "@/types/movies";

export const useMovieStore = defineStore("movie", {
  actions: {
    async fetchList(params?: {
      page?: number;
      sortBy?: string;
      withGenres?: string;
    }) {
      return await $fetch<any>("/api/movie/allMovie", {
        query: {
          include_adult: false,
          include_video: false,
          language: "en-US",
          page: params?.page ?? 1,
          sort_by: params?.sortBy ?? "popularity.desc",
          ...(params?.withGenres ? { with_genres: params.withGenres } : {}),
        },
      });
    },
    async fetchGenres(language = "en") {
      return await $fetch<TmdbGenreResponse>("/api/movie/genre", {
        query: { language },
      });
    },
    async fetchTopMovies(page: number) {
      return await $fetch<any>("/api/movie/topMovie", {
        query: {
          language: "en-US",
          page,
        },
      });
    },
  },
});
