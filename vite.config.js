import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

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
  plugins: [svelte()]
});
