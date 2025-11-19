// // vite.config.js
// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwind from "tailwindcss";
// import autoprefixer from "autoprefixer";

// export default defineConfig({
//   plugins: [react()],
//   base: "./",
//   build: {
//     cssCodeSplit: true,  // Split CSS per chunk/page
//     minify: "esbuild",   // Fast and small output
//     target: "esnext",    // Modern JS output
//   },
//   css: {
//     postcss: {
//       plugins: [
//         tailwind(),
//         autoprefixer(),   // Adds browser compatibility prefixes
//       ],
//     },
//   },
// });
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import autoprefixer from "autoprefixer";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    cssCodeSplit: true,
    minify: "esbuild",
    target: "esnext",
  },
  css: {
    postcss: {
      plugins: [tailwind(), autoprefixer()],
    },
  },
});
