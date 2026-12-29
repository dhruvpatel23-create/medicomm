import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { posix, resolve } from "node:path";
import { rmSync } from "node:fs";

const privateTheoryAssets = {
  name: "private-theory-assets",
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const url = new URL(request.url, "http://localhost");
      let pathname;
      try {
        pathname = posix.normalize(decodeURIComponent(url.pathname).replaceAll("\\", "/"));
      } catch {
        return next();
      }
      if (/^\/(?:short-notes\.json$|theory-answers\/)/i.test(pathname)) {
        // Route encoded and case-variant paths through the proxy before Vite serves public files.
        const route = pathname.toLowerCase() === "/short-notes.json" ? "/short-notes.json" : "/theory-answers/";
        request.url = route + encodeURI(pathname.slice(route.length)) + url.search;
      }
      next();
    });
  },
  closeBundle() {
    const distDir = resolve(process.cwd(), "dist");
    for (const rel of [
      "short-notes.json",
      "theory-answers",
      "practice-question-bank.json",
      "Medulla_TechStack_APIs_Documentation.pdf",
      "probe.tmp",
      "write-probe.tmp",
    ]) {
      rmSync(resolve(distDir, rel), { recursive: true, force: true });
    }
  },
};

export default defineConfig({
  plugins: [react(), privateTheoryAssets],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          radix: [
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-tabs",
            "@radix-ui/react-tooltip",
          ],
          motion: ["framer-motion"],
          icons: ["lucide-react"],
        },
      },
    },
  },
  optimizeDeps: {
    entries: ["index.html"],
  },
  server: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
    watch: {
      ignored: [
        "**/.tmp/**",
        "**/output/**",
        "**/scratch/**",
        "**/runtime-data/**",
      ],
    },
    proxy: {
      "/api": "http://127.0.0.1:4174",
      "/uploads": "http://127.0.0.1:4174",
      "/short-notes.json": "http://127.0.0.1:4174",
      "/theory-answers/": "http://127.0.0.1:4174",
    },
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/short-notes.json", "**/theory-answers/**"],
    },
  },
});
