export const API_MAPPING: Record<string, string> = {
  // Alias pendek -> path di bawah /account/{account_id}
  "/movie/allMovie": "/tmdb/discover/movie",
  "/movie/genre": "/tmdb/genre/movie/list",
  "/movie/topMovie": "/tmdb/movie/top_rated",
};

export const resolveBackendPath = (publicPath: string): string => {
  const [rawPath, queryString] = publicPath.split("?");
  const pathOnly = rawPath || "/";
  const mappedPath = API_MAPPING[pathOnly] ?? "/lists";

  return queryString ? `${mappedPath}?${queryString}` : mappedPath;
};
