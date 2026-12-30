export const $apiMovie = $fetch.create({
  onRequest({ options }) {
    const config = useRuntimeConfig();
    const base = String(config.public.apiProxyPath).replace(
      /\/$/,
      "",
    );
    const accountId = String(
      config.public.tmdbAccountId || config.tmdbAccountId || "",
    ).trim();

    options.baseURL = accountId ? `${base}/${accountId}` : base;
  },
  onResponseError({ response }) {
    console.error("API Error:", response._data);
  },
});
