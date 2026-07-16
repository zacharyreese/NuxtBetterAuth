// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@onmax/nuxt-better-auth'],
  auth: {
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
    '/dashboard': { auth: { only: 'user', redirectTo: '/' } },
  },
})