import express from "express";
import { generarBufferQR } from "./qrService.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

function esUrlValida(valor) {
  try {
    const parsed = new URL(valor);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

app.post("/api/qr", async (req, res) => {
  const { url } = req.body;

  if (!url || !esUrlValida(url)) {
    return res.status(400).json({
      error: "Ingresa una URL válida que empiece por http:// o https://",
    });
  }

  try {
    const bufferPng = await generarBufferQR(url);
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "no-store");
    return res.send(bufferPng);
  } catch (err) {
    console.error("Error al generar QR:", err);
    return res.status(500).json({ error: "No se pudo generar el código QR" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
