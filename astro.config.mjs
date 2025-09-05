// @ts-check
import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";
import db from "@astrojs/db";
import vercel from "@astrojs/vercel/serverless";
import clerk from "@clerk/astro";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  integrations: [vue(), db(), clerk(), tailwind()],
  output: "server",  // Changed to server mode for proper redirects
  adapter: vercel(),
  server: {
    host: true  // Allow connections from all IPs
  }
});