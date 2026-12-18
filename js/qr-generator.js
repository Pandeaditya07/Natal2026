/* ============================================
   QR CODE GENERATOR — 10 RECIPIENTS
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const baseUrlInput = document.getElementById("base-url-input");
  const btnGenerate = document.getElementById("btn-generate");
  const qrGrid = document.getElementById("qr-grid");

  // Default URL otomatis mengikuti lokasi saat ini (Live Server / Vercel)
  const defaultBase =
    window.location.origin +
    window.location.pathname.replace(/admin\.html$/i, "index.html");
  baseUrlInput.value = defaultBase;

  function buildTargetUrl(base, id) {
    const cleanBase = base.trim().replace(/\?.*$/, "");
    const separator =
      cleanBase.endsWith("/") || cleanBase.endsWith(".html") ? "" : "/";
    return `${cleanBase}${separator}?to=${encodeURIComponent(id)}`;
  }

  function renderAllQRCodes() {
    const baseUrl = baseUrlInput.value.trim();
    if (!baseUrl) return;

    qrGrid.innerHTML = "";

    Object.keys(recipients).forEach((id) => {
      const person = recipients[id];
      const fullUrl = buildTargetUrl(baseUrl, id);

      const card = document.createElement("div");
      card.className = "qr-card";

      card.innerHTML = `
        <h2 class="qr-card-name">${person.name}</h2>
        <p class="qr-card-id">?to=${id}</p>
        <div class="qr-box" id="qr-${id}"></div>
        <p class="qr-url-preview">${fullUrl}</p>
        <div class="qr-actions">
          <button class="btn-card primary" data-download="${id}" data-name="${person.name}" type="button">
            <i data-lucide="download"></i>
            <span>Download PNG</span>
          </button>
          <button class="btn-card" data-copy="${fullUrl}" type="button">
            <i data-lucide="copy"></i>
            <span>Salin Link</span>
          </button>
          <a class="btn-card" href="${fullUrl}" target="_blank" rel="noopener">
            <i data-lucide="external-link"></i>
            <span>Buka Kartu</span>
          </a>
        </div>
      `;

      qrGrid.appendChild(card);

      new QRCode(document.getElementById(`qr-${id}`), {
        text: fullUrl,
        width: 170,
        height: 170,
        colorDark: "#0b2a20",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Event Download PNG
    qrGrid.querySelectorAll("[data-download]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-download");
        const name = btn.getAttribute("data-name");
        const container = document.getElementById(`qr-${id}`);
        const canvas = container.querySelector("canvas");
        const img = container.querySelector("img");

        const dataUrl = canvas
          ? canvas.toDataURL("image/png")
          : img
            ? img.src
            : null;

        if (!dataUrl) return;

        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `QR-${name.replace(/\s+/g, "-")}.png`;
        link.click();
      });
    });

    // Event Salin Link
    qrGrid.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const url = btn.getAttribute("data-copy");
        navigator.clipboard.writeText(url).then(() => {
          const span = btn.querySelector("span");
          const oldText = span.textContent;
          span.textContent = "Tersalin!";
          setTimeout(() => {
            span.textContent = oldText;
          }, 1500);
        });
      });
    });
  }

  btnGenerate.addEventListener("click", renderAllQRCodes);
  renderAllQRCodes();
});
