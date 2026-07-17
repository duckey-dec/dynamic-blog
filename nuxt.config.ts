// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-07-16",

  devtools: {
    enabled: true,
  },

  modules: [
    "@nuxtjs/tailwindcss",
  ],

  css: [
    "~/assets/css/main.css",
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },

      title: "Blog Details",

      meta: [
        {
          name: "description",
          content: "Dynamic blog details page",
        },
      ],

      link: [
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
        },
      ],
    },
  },

  runtimeConfig: {
    // Server-only
    blogApiBase:
      process.env.NUXT_BLOG_API_BASE ||
      "https://api.boom.yugme.com/api/pages/blog",

    // Client + Server
    public: {
      blogApiBase:
        process.env.NUXT_PUBLIC_BLOG_API_BASE ||
        "https://api.boom.yugme.com/api/pages/blog",
    },
  },

  typescript: {
    strict: true,
  },
});