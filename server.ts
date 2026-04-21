import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Movie Crawling from OPhim
  app.get("/api/crawl/ophim", async (req, res) => {
    try {
      const page = req.query.page || 1;
      const response = await fetch(`https://ophim1.com/danh-sach/phim-moi-cap-nhat?page=${page}`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Crawling error:", error);
      res.status(500).json({ error: "Failed to crawl movies" });
    }
  });

  app.get("/api/crawl/ophim/detail", async (req, res) => {
    try {
      const slug = req.query.slug;
      if (!slug) return res.status(400).json({ error: "Slug required" });
      const response = await fetch(`https://ophim1.com/phim/${slug}`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Detail crawl error:", error);
      res.status(500).json({ error: "Failed to crawl movie detail" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom", // Changed to custom to handle index manually
    });
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await fs.readFile(path.resolve(__dirname, "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
