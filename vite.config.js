import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DEFAULT_SITE_URL = "https://www.korodev.com";

function injectSiteUrl(siteUrl) {
  const normalized = siteUrl.replace(/\/$/, "");

  return {
    name: "inject-site-url",
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", normalized);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL ?? DEFAULT_SITE_URL;
  const base = env.VITE_BASE_PATH ?? "/";

  return {
    plugins: [tailwindcss(), react(), injectSiteUrl(siteUrl)],
    base,
    define: {
      __SITE_URL__: JSON.stringify(siteUrl.replace(/\/$/, "")),
    },
  };
});
