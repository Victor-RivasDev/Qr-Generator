const form = document.getElementById("qr-form");
const urlInput = document.getElementById("url-input");
const filenameInput = document.getElementById("filename-input");
const submitBtn = document.getElementById("submit-btn");
const statusMsg = document.getElementById("status-msg");
const qrPreview = document.getElementById("qr-preview");
const downloadBtn = document.getElementById("download-btn");

let currentObjectUrl = null;

function sanitizarNombre(nombre) {
  return (
    nombre
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "codigo-qr"
  );
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const url = urlInput.value.trim();
  const nombreLimpio = sanitizarNombre(filenameInput.value);

  submitBtn.disabled = true;
  statusMsg.textContent = "Generando QR...";

  try {
    const response = await fetch("/api/qr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || "Error al generar el QR");
    }

    const blob = await response.blob();

    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
    }

    currentObjectUrl = URL.createObjectURL(blob);
    qrPreview.src = currentObjectUrl;
    qrPreview.hidden = false;

    downloadBtn.href = currentObjectUrl;
    downloadBtn.download = `${nombreLimpio}.png`;
    downloadBtn.hidden = false;

    statusMsg.textContent = "";
  } catch (error) {
    statusMsg.textContent = error.message;
  } finally {
    submitBtn.disabled = false;
  }
});
