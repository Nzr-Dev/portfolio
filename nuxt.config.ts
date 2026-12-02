// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/fonts", "@nuxt/icon"],
  css: ["@/assets/scss/main.scss"],
  typescript: {
    strict: true,
  },
  app: {
    head: {
      title: "Portfolio",
    },
    pageTransition: { name: "page", mode: "out-in" },
    rootId: "app",
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/scss/variables" as *;
            @use "@/assets/scss/mixins" as *;
          `,
        },
      },
    },
  },
});
