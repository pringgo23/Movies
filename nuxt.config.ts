// https://nuxt.com/docs/api/configuration/nuxt-config
import process from "node:process";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  runtimeConfig: {
    tmdbAccountId: process.env.NUXT_ACCOUNT_ID,
    tmdbReadAccessToken: process.env.NUXT_READ_ACCESS_TOKEN,
    tmdbBaseUrl: process.env.NUXT_BASE_URL,
    public: {
      apiProxyPath: "/api",
    },
  },
  modules: [
    "@pinia/nuxt",
    "@nuxtjs/tailwindcss",
    "@nuxt/image",
    "shadcn-nuxt",
  ],
  css: ["~/assets/css/main.css"],
});
