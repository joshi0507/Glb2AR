"use client";

import { useState, useEffect } from "react";

interface QRPanelProps {
  arPageUrl: string;
  slug: string;
}

interface QRData {
  png: string;
  svg: string;
}

export default function QRPanel({ arPageUrl, slug }: QRPanelProps) {
  const [qr, setQr] = useState<QRData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function generateQR() {
      try {
        setLoading(true);
        const res = await fetch("/api/qr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: arPageUrl, slug }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "QR generation failed");
        setQr(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to generate QR");
      } finally {
        setLoading(false);
      }
    }
    generateQR();
  }, [arPageUrl, slug]);

  const downloadPNG = () => {
    if (!qr) return;
    const link = document.createElement("a");
    link.href = qr.png;
    link.download = `ar-qr-${slug}.png`;
    link.click();
  };

  const downloadSVG = () => {
    if (!qr) return;
    const blob = new Blob([qr.svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ar-qr-${slug}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AR Experience",
          text: "View this 3D model in Augmented Reality",
          url: arPageUrl,
        });
      } catch {
        // User cancelled
      }
    }
  };

  const handlePrint = () => {
    if (!qr) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>AR QR Code — ${slug}</title>
          <style>
            body { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: -apple-system, sans-serif; padding: 2rem; }
            img { width: 300px; height: 300px; }
            p { margin-top: 1rem; font-size: 0.875rem; color: #555; word-break: break-all; max-width: 320px; text-align: center; }
            h1 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; }
          </style>
        </head>
        <body>
          <h1>Scan for AR Experience</h1>
          <img src="${qr.png}" alt="AR QR Code" />
          <p>${arPageUrl}</p>
          <script>window.onload = () => { window.print(); window.close(); }<\/script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <div className="card" style={{ padding: "var(--space-6)" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "var(--space-8)",
          alignItems: "start",
        }}
      >
        {/* QR preview */}
        <div>
          <div
            style={{
              width: 200,
              height: 200,
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--color-border)",
              background: "var(--color-surface-2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {loading && (
              <div
                style={{
                  width: 28,
                  height: 28,
                  border: "2.5px solid var(--color-accent)",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                }}
                className="animate-spin"
              />
            )}
            {qr && !loading && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={qr.png}
                alt={`QR code for AR experience — ${slug}`}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            )}
            {error && !loading && (
              <p className="text-xs text-muted" style={{ padding: "1rem", textAlign: "center" }}>
                Failed to generate QR
              </p>
            )}
          </div>

          {qr && (
            <p className="text-xs text-subtle" style={{ marginTop: "var(--space-2)", textAlign: "center" }}>
              512×512 · High resolution
            </p>
          )}
        </div>

        {/* QR actions */}
        <div>
          <p
            className="text-xs"
            style={{
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-text-muted)",
              marginBottom: "var(--space-4)",
            }}
          >
            QR Code
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-3)",
            }}
          >
            <button
              id="download-png-btn"
              className="btn btn-primary"
              onClick={downloadPNG}
              disabled={!qr || loading}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download PNG
            </button>

            <button
              id="download-svg-btn"
              className="btn btn-secondary"
              onClick={downloadSVG}
              disabled={!qr || loading}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download SVG
            </button>

            {typeof navigator !== "undefined" && "share" in navigator && (
              <button
                id="share-btn"
                className="btn btn-secondary"
                onClick={handleShare}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                Share Link
              </button>
            )}

            <button
              id="print-qr-btn"
              className="btn btn-ghost"
              onClick={handlePrint}
              disabled={!qr || loading}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              Print QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
