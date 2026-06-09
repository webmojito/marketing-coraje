import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import type { Connect } from "vite";
import type { IncomingMessage, ServerResponse } from "http";
import compression from "compression";
import crypto from "crypto";

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    "BASE_PATH environment variable is required but was not provided.",
  );
}

// ─── Stable build-time values (used for Last-Modified + ETag) ────────────────
const BUILD_TIME = new Date().toUTCString();
const HTML_ETAG = `"coraje-${crypto.createHash("sha1").update(BUILD_TIME).digest("hex").slice(0, 16)}"`;

// ─── Cache-Control policies ───────────────────────────────────────────────────
function getCacheControl(url: string): string | null {
  if (/\/assets\/[^/]+-[a-f0-9]{8,}\.(js|css)$/.test(url)) {
    return "public, max-age=31536000, immutable";
  }
  if (/\.(png|jpg|jpeg|webp|svg|ico|woff2?)(\?.*)?$/.test(url)) {
    return "public, max-age=604800, stale-while-revalidate=86400";
  }
  if (url.endsWith(".html") || url === "/" || url === "") {
    // RAG-friendly: cache for 1 h, revalidate in background for 24 h,
    // serve stale on errors for up to 7 days.
    return "public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800";
  }
  if (url.endsWith(".xml") || url.endsWith(".txt")) {
    return "public, max-age=86400, stale-while-revalidate=604800";
  }
  return null;
}

// ─── Middleware: cache headers + ETag + conditional GET ──────────────────────
//
// Intercepts res.writeHead so we can override Cache-Control AFTER Vite's own
// middleware has set its value (Vite always sets "no-cache" on HTML). By
// wrapping writeHead we guarantee our value wins regardless of call order.
//
function cacheAndEtagMiddleware(): Connect.NextHandleFunction {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = req.url ?? "";
    const isHtml = url.endsWith(".html") || url === "/" || url === "";

    if (isHtml) {
      // Conditional GET: If-None-Match
      const ifNoneMatch = req.headers["if-none-match"];
      if (ifNoneMatch === HTML_ETAG) {
        res.writeHead(304);
        res.end();
        return;
      }
      // Conditional GET: If-Modified-Since
      const ifModSince = req.headers["if-modified-since"];
      if (ifModSince) {
        const reqMs = new Date(ifModSince).getTime();
        const buildMs = new Date(BUILD_TIME).getTime();
        if (!isNaN(reqMs) && !isNaN(buildMs) && reqMs >= buildMs) {
          res.writeHead(304);
          res.end();
          return;
        }
      }
    }

    // ── Wrap writeHead to inject our headers right before the response is sent.
    // Vite sometimes passes headers as the 2nd argument to writeHead() directly
    // (bypassing res.setHeader), so we must patch both paths.
    const origWriteHead = res.writeHead.bind(res) as typeof res.writeHead;
    (res as any).writeHead = (
      statusCode: number,
      statusMessageOrHeaders?: string | Record<string, string | string[]>,
      headers?: Record<string, string | string[]>,
    ) => {
      const cc = getCacheControl(url);

      // Helper to patch a mutable headers object (when passed inline to writeHead)
      function applyTo(obj: Record<string, string | string[]>) {
        if (cc) obj["Cache-Control"] = cc;
        if (isHtml) {
          obj["ETag"] = HTML_ETAG;
          obj["Last-Modified"] = BUILD_TIME;
          obj["X-Robots-Tag"] = "index, follow, max-snippet:-1, max-image-preview:large";
        }
      }

      // Also apply via setHeader so they appear on res.getHeaders()
      if (cc) res.setHeader("Cache-Control", cc);
      if (isHtml) {
        res.setHeader("ETag", HTML_ETAG);
        res.setHeader("Last-Modified", BUILD_TIME);
        res.setHeader("X-Robots-Tag", "index, follow, max-snippet:-1, max-image-preview:large");
      }

      if (typeof statusMessageOrHeaders === "string") {
        // writeHead(code, message, headersObj)
        if (headers && typeof headers === "object") applyTo(headers);
        return origWriteHead(statusCode, statusMessageOrHeaders, headers as any);
      } else if (statusMessageOrHeaders && typeof statusMessageOrHeaders === "object") {
        // writeHead(code, headersObj)
        applyTo(statusMessageOrHeaders);
        return origWriteHead(statusCode, statusMessageOrHeaders as any);
      }
      return origWriteHead(statusCode);
    };

    next();
  };
}

// ─── Gzip compression (via battle-tested `compression` package) ──────────────
function gzipMiddleware(): Connect.NextHandleFunction {
  const handler = compression({ level: 6, threshold: 1024 });
  return (req, res, next) => handler(req, res, next);
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    {
      name: "perf-headers",
      configureServer(server) {
        server.middlewares.use(gzipMiddleware());
        server.middlewares.use(cacheAndEtagMiddleware());
      },
      configurePreviewServer(server) {
        server.middlewares.use(gzipMiddleware());
        server.middlewares.use(cacheAndEtagMiddleware());
      },
    },
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return "vendor-react";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-lucide";
          }
          if (id.includes("node_modules/@radix-ui")) {
            return "vendor-radix";
          }
          if (id.includes("node_modules/zod") || id.includes("node_modules/@hookform") || id.includes("node_modules/react-hook-form")) {
            return "vendor-forms";
          }
          if (id.includes("node_modules/@tanstack")) {
            return "vendor-query";
          }
        },
        chunkFileNames: "assets/[name]-[hash].js",
        entryFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
    minify: "esbuild",
    target: "es2022",
    reportCompressedSize: false,
    chunkSizeWarningLimit: 600,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
