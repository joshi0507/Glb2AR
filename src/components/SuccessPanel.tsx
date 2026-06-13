"use client";

import { useState, useEffect, useCallback } from "react";
import type { UploadResult } from "@/app/page";
import QRPanel from "./QRPanel";

interface SuccessPanelProps {
  result: UploadResult;
  onReset: () => void;
}

export default function SuccessPanel({ result, onReset }: SuccessPanelProps) {
  const [copied, setCopied] = useState(false);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(result.arPageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }, [result.arPageUrl]);

  return (
    <div className="animate-fade-in">
      {/* Success header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "var(--space-12)",
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "#ecfdf5",
            border: "1px solid #6ee7b7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto var(--space-6)",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="text-display" style={{ marginBottom: "var(--space-4)" }}>
          Your AR experience is live.
        </h2>
        <p className="text-subtitle">
          {result.name} has been uploaded and is ready to view in augmented
          reality.
        </p>
      </div>

      {/* Success checklist */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "var(--space-4)",
          marginBottom: "var(--space-10)",
        }}
      >
        {[
          { label: "Model Uploaded", detail: result.fileSize },
          { label: "AR Experience Created", detail: `/ar/${result.slug}` },
          { label: "QR Code Generated", detail: "High resolution" },
        ].map((item) => (
          <div
            key={item.label}
            className="card"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              padding: "var(--space-4)",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#ecfdf5",
                border: "1px solid #6ee7b7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p
                className="text-small"
                style={{ fontWeight: 600, marginBottom: 2 }}
              >
                {item.label}
              </p>
              <p className="text-xs text-muted font-mono">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* URL section */}
      <div
        className="card"
        style={{ marginBottom: "var(--space-6)", padding: "var(--space-6)" }}
      >
        <p
          className="text-xs"
          style={{
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-text-muted)",
            marginBottom: "var(--space-3)",
          }}
        >
          AR Experience URL
        </p>
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: 200,
              padding: "0.625rem 0.875rem",
              background: "var(--color-surface-2)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              fontFamily: "monospace",
              fontSize: "0.875rem",
              color: "var(--color-text)",
              overflowX: "auto",
              whiteSpace: "nowrap",
            }}
          >
            {result.arPageUrl}
          </div>
          <button
            id="copy-link-btn"
            className={`btn ${copied ? "btn-secondary" : "btn-primary"}`}
            onClick={copyLink}
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
                Copy Link
              </>
            )}
          </button>
          <a
            id="open-ar-btn"
            href={result.arPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Open AR Page
          </a>
        </div>
      </div>

      {/* QR Panel */}
      <QRPanel arPageUrl={result.arPageUrl} slug={result.slug} />

      {/* Generate another */}
      <div style={{ textAlign: "center", marginTop: "var(--space-12)" }}>
        <button
          id="generate-new-btn"
          className="btn btn-ghost"
          onClick={onReset}
        >
          ← Generate Another
        </button>
      </div>
    </div>
  );
}
