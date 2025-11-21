// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    runtimeConfig: {
        // Private keys are only available on the server
        apiBase: "http://localhost:3001", // Default value (overridden by NUXT_API_BASE)
    },

    modules: ["@nuxt/eslint", "@nuxt/hints", "@nuxt/ui"],

    icon: {
        // This forces the browser to fetch from the public API
        // bypassing your local Docker server's internal API issues.
        provider: "iconify",

        // Alternatively, if you used Solution 1, ensure this is set:
        // serverBundle: 'local',
    },
});
