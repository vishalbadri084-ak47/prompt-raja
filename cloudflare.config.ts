import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "prompt-raja",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-20",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      // Local dev values only. Real deploys override via `wrangler secret put`.
      KV_REST_API_URL: { type: "text", value: "<KV_REST_API_URL>" },
      KV_REST_API_TOKEN: { type: "text", value: "<KV_REST_API_TOKEN>" },
      GOOGLE_GENERATIVE_AI_API_KEY: { type: "text", value: "<GOOGLE_GENERATIVE_AI_API_KEY>" },
    },
  }),
});
