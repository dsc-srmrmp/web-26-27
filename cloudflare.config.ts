import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "72d6cbaf6b67472b56714f9cbce27771",
  worker: {
    name: "dscsrm-website",
    compatibilityDate: "2026-11-29",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    domains: [
      "www.dscsrm.com",
      "dscsrm.com",
    ],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
