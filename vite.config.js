import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: {
        main: "index.html",
        game: "game.html",
      },
    },
  },
});
