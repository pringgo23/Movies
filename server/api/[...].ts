import { resolveBackendPath } from "../utils/apiMap";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const publicPath = event.path.replace(/^\/api/, "").split("?")[0] || "/";
  const resolvedPath = publicPath.startsWith("/tmdb/")
    ? publicPath
    : resolveBackendPath(publicPath);
  const tmdbPath = resolvedPath.replace(/^\/tmdb/, "");
  const targetUrl = `https://api.themoviedb.org/3${tmdbPath}`;

  return await $fetch(targetUrl, {
    method: getMethod(event) as any,
    query: getQuery(event),
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${config.tmdbReadAccessToken}`,
    },
  });
});
