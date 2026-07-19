import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Make sure the public directory exists
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Handle raw video uploads up to 100MB with preserved file extension
  app.post("/api/upload-video", (req, res) => {
    const ext = (req.query.ext as string || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "");
    const filename = `video.${ext}`;
    const videoPath = path.join(publicDir, filename);
    const writeStream = fs.createWriteStream(videoPath);

    console.log(`Iniciando recebimento de upload do vídeo: ${filename} (Tipo: ${req.headers["content-type"]})`);

    req.pipe(writeStream);

    writeStream.on("finish", () => {
      console.log(`Vídeo salvo com sucesso em public/${filename}!`);
      res.json({ success: true, url: `/${filename}` });
    });

    req.on("error", (err) => {
      console.error("Erro no stream do request:", err);
      res.status(500).json({ error: "Erro ao receber o arquivo no servidor. Conexão interrompida." });
    });

    writeStream.on("error", (err) => {
      console.error("Erro ao escrever arquivo de vídeo:", err);
      res.status(500).json({ error: "Erro ao salvar o arquivo no disco do servidor." });
    });
  });

  // Serve static files from public
  app.use(express.static(publicDir));

  // Serve Vite in development, static build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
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

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
