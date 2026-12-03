import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

const url = process.argv[2] || "https://drive.google.com";
const nombreArchivo = process.argv[3] || "codigo-qr.png";

const carpetaSalida = path.resolve("qrs");
fs.mkdirSync(carpetaSalida, { recursive: true });

const rutaCompleta = path.join(carpetaSalida, nombreArchivo);

await QRCode.toFile(rutaCompleta, url, {
  type: "png",
  width: 512,
  margin: 2,
  errorCorrectionLevel: "M",
  color: {
    dark: "#000000",
    light: "#FFFFFF",
  },
});

console.log(`QR generado en: ${rutaCompleta}`);
