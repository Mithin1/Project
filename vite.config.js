import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Inside the Base44 preview sandbox the dev server is reached through the preview
// proxy, which sends the sandbox host (3000-<id>.<sandbox domain>) and the public
// preview origin. Only then do we widen the dev-server host allowlist; with
// BASE44_PREVIEW_MODE unset the default Vite behaviour is untouched.
const previewMode = process.env.BASE44_PREVIEW_MODE === "1";
const allowedHosts = [];

if (previewMode) {
  if (process.env.BASE44_PUBLIC_HOST_SUFFIX) {
    allowedHosts.push(`3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`);
  }
  if (process.env.BASE44_SANDBOX_HOST_DOMAIN) {
    allowedHosts.push(`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`);
  }
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    ...(allowedHosts.length ? { allowedHosts } : {}),
  },
});
