"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface ModelData {
  id: string;
  slug: string;
  name: string;
  storageUrl: string;
  arPageUrl: string;
  viewCount: number;
}

interface ARViewerProps {
  model: ModelData;
}



export default function ARViewer({ model }: ARViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [shared, setShared] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load Model Viewer script
  useEffect(() => {
    if (document.querySelector('script[src*="model-viewer"]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
    document.head.appendChild(script);
  }, []);

  // Track AR launch
  const handleARLaunch = async () => {
    try {
      await fetch(`/api/models/${model.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ incrementArLaunch: true }),
      });
    } catch {
      // non-blocking
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${model.name} — AR Experience`,
          text: `View ${model.name} in Augmented Reality`,
          url: model.arPageUrl,
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(model.arPageUrl);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        color: "white",
      }}
    >
      {/* Minimal top bar */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          padding: "var(--space-4) var(--space-6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.9) 0%, transparent 100%)",
        }}
      >
        {/* Back */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-2)",
            color: "rgba(255,255,255,0.7)",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontWeight: 500,
            transition: "color 0.2s",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          AR QR
        </Link>

        {/* Actions */}
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <button
            id="share-ar-btn"
            onClick={handleShare}
            style={{
              padding: "0.5rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.08)",
              color: shared ? "#10b981" : "white",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="Share"
          >
            {shared ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            )}
          </button>

          <button
            id="fullscreen-btn"
            onClick={toggleFullscreen}
            style={{
              padding: "0.5rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.08)",
              color: "white",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            title="Fullscreen"
          >
            {isFullscreen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3v3a2 2 0 01-2 2H3m18 0h-3a2 2 0 01-2-2V3m0 18v-3a2 2 0 012-2h3M3 16h3a2 2 0 012 2v3" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Model Viewer — fills the screen */}
      <div style={{ flex: 1, position: "relative" }}>
        <model-viewer
          id="ar-model-viewer"
          src={model.storageUrl}
          alt={`3D model of ${model.name}`}
          ar="true"
          ar-modes="scene-viewer webxr quick-look"
          camera-controls="true"
          auto-rotate="true"
          shadow-intensity="1"
          shadow-softness="0.5"
          exposure="1"
          tone-mapping="neutral"
          minimum-render-scale="1"
          ar-scale="auto"
          environment-image="neutral"
          loading="eager"
          reveal="auto"
          style={{
            width: "100%",
            height: "100%",
            minHeight: "100vh",
            background: "transparent",
          }}
        >
          {/* AR button slot */}
          <button
            slot="ar-button"
            id="view-in-ar-btn"
            style={{
              position: "absolute",
              bottom: 120,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "0.875rem 2rem",
              background: "var(--color-accent)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-lg)",
              fontFamily: "var(--font-sans)",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              boxShadow: "0 4px 24px rgba(99, 102, 241, 0.4)",
              whiteSpace: "nowrap",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            View in AR
          </button>
        </model-viewer>
      </div>

      {/* Bottom info panel */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "var(--space-6)",
          background:
            "linear-gradient(to top, rgba(10,10,10,0.95) 0%, transparent 100%)",
          paddingBottom: "calc(var(--space-6) + env(safe-area-inset-bottom))",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "white",
            marginBottom: "var(--space-1)",
          }}
        >
          {model.name}
        </h1>
        <p
          style={{
            fontSize: "0.8125rem",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          {model.viewCount + 1} view{model.viewCount !== 0 ? "s" : ""} &middot; Tap "View in AR" to place in your space
        </p>
      </div>
    </div>
  );
}
