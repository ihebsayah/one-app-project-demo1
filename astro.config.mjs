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
  output: "server",
  adapter: vercel(),
});