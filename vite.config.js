import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { VitePWA } from "vite-plugin-pwa";

function getGitHubPagesBasePath() {
  const repository = process.env.GITHUB_REPOSITORY;

  if (!repository) {
    return "/";
  }

  const repoName = repository.split("/")[1] || "";

  if (!repoName || repoName.endsWith(".github.io")) {
    return "/";
  }

  return `/${repoName}/`;
}

export default defineConfig({
  base:
    process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? getGitHubPagesBasePath() : "/"),
  plugins: [
    svelte(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "pwa-icon.svg",
        "pwa-192x192.png",
        "pwa-512x512.png",
        "screenshot-wide.png",
        "screenshot-mobile.png"
      ],
      manifest: {
        name: "Emoji Speech",
        short_name: "Emoji Speech",
        description: "Tap an emoji and hear it spoken aloud",
        theme_color: "#fff7ed",
        background_color: "#fff7ed",
        display: "standalone",
        scope: ".",
        start_url: ".",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ],
        screenshots: [
          {
            src: "screenshot-wide.png",
            sizes: "1280x720",
            type: "image/png",
            form_factor: "wide",
            label: "Emoji Speech desktop view"
          },
          {
            src: "screenshot-mobile.png",
            sizes: "390x844",
            type: "image/png",
            label: "Emoji Speech mobile view"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,json,svg,png,ico,webp,woff2}"],
        navigateFallback: "index.html",
        cleanupOutdatedCaches: true
      }
    })
  ]
});
