import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "RMS+",
  version: "0.1.0",
  description:
    "RMS+ side panel — React, TanStack Query, Tailwind (foldable panel template).",
  minimum_chrome_version: "114",
  permissions: ["sidePanel", "storage"],
  // Without host matches, Chrome lists RMS+ under "No access needed" on sites like Skool.
  // Declare Skool origins so the extension can use scripting/tabs APIs on those pages later.
  host_permissions: ["https://skool.com/*", "https://*.skool.com/*"],
  background: {
    service_worker: "src/background.ts",
    type: "module",
  },
  action: {
    default_title: "Open RMS+",
  },
  side_panel: {
    default_path: "sidepanel.html",
  },
});
