// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@onmax/nuxt-better-auth',
    '@nuxt/ui'
  ],

  // Nuxt UI
  css: ['~/assets/css/main.css'],
  ui: {
    prefix: 'Nuxt',
    colorMode: false
  },

  // Nuxt Better Auth
  auth: {
    serverConfig: 'server/auth/auth.config',
    redirects: {
      login: '/',
      guest: '/dashboard',
      authenticated: '/dashboard',
      logout: '/',
    },
    preserveRedirect: true,
    redirectQueryKey: 'redirect',
  },
  routeRules: {
    '/': { auth: { only: 'guest', redirectTo: '/dashboard' } },
    '/dashboard/**': { auth: { only: 'user', redirectTo: '/' } },
  },

  // Include root-level config files in the node tsconfig so they get Node types
  typescript: {
    nodeTsConfig: {
      include: ['../drizzle.config.ts'],
    },
  },
})