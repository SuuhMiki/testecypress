const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://ebac-agenda-contatos-tan.vercel.app",
    setupNodeEvents(on, config) {
      // Você pode adicionar plugins aqui se quiser
    },
  },
});
