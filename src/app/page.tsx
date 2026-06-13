"use client";

import { useState, useCallback, useRef } from "react";
import Link from "next/link";
import UploadZone from "@/components/UploadZone";
import SuccessPanel from "@/components/SuccessPanel";
import Header from "@/components/Header";

export interface UploadResult {
  id: string;
  slug: string;
  name: string;
  originalFilename: string;
  storageUrl: string;
  fileSize: string;
  arPageUrl: string;
  createdAt: string;
}

export default function HomePage() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleUploadSuccess = useCallback((result: UploadResult) => {
    setUploadResult(result);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, []);

  const handleReset = useCallback(() => {
    setUploadResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        style={{
          paddingTop: "var(--space-24)",
          paddingBottom: "var(--space-16)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-narrow" style={{ textAlign: "center" }}>
          <div
            className="badge badge-accent"
            style={{ marginBottom: "var(--space-6)", display: "inline-flex" }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--color-accent)",
              }}
            />
            No sign-up required
          </div>

          <h1
            className="text-hero"
            style={{
              marginBottom: "var(--space-6)",
              background: "linear-gradient(135deg, #09090b 60%, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Turn Any 3D Model
            <br />
            Into An AR Experience.
          </h1>

          <p
            className="text-subtitle"
            style={{
              maxWidth: 560,
              margin: "0 auto var(--space-10)",
              fontSize: "1.25rem",
              lineHeight: 1.6,
            }}
          >
            Upload a GLB file, generate a shareable AR page, and create a
            downloadable QR code — instantly.
          </p>

          <div
            style={{
              display: "flex",
              gap: "var(--space-3)",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a href="#upload" className="btn btn-primary btn-lg">
              Upload Model
            </a>
            <Link href="/demo" className="btn btn-secondary btn-lg">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────── */}
      <section
        style={{
          padding: "var(--space-16) 0",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-narrow">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "var(--space-8)",
            }}
          >
            {[
              {
                step: "01",
                title: "Upload",
                desc: "Drag and drop your .glb file. We validate the format instantly.",
              },
              {
                step: "02",
                title: "Generate",
                desc: "A unique AR page is created with a clean, shareable URL.",
              },
              {
                step: "03",
                title: "Share",
                desc: "Download the QR code and place it anywhere. Customers scan and see AR.",
              },
            ].map((item) => (
              <div key={item.step}>
                <div
                  style={{
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: "var(--color-accent)",
                    textTransform: "uppercase",
                    marginBottom: "var(--space-3)",
                  }}
                >
                  {item.step}
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  {item.title}
                </h3>
                <p className="text-small text-muted" style={{ lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Upload Zone ──────────────────────────────────────────── */}
      <section
        id="upload"
        style={{
          padding: "var(--space-24) 0",
          scrollMarginTop: "var(--space-8)",
        }}
      >
        <div className="container-narrow">
          {!uploadResult ? (
            <>
              <div style={{ marginBottom: "var(--space-12)", textAlign: "center" }}>
                <h2 className="text-display" style={{ marginBottom: "var(--space-4)" }}>
                  Upload Your Model
                </h2>
                <p className="text-subtitle">
                  Supports .glb format up to{" "}
                  {process.env.NEXT_PUBLIC_MAX_SIZE_MB || "50"}MB.
                </p>
              </div>
              <UploadZone onSuccess={handleUploadSuccess} />
            </>
          ) : (
            <div ref={resultRef}>
              <SuccessPanel result={uploadResult} onReset={handleReset} />
            </div>
          )}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          background: "linear-gradient(to bottom, var(--color-surface) 0%, var(--color-bg) 100%)",
          padding: "var(--space-16) 0 var(--space-8)",
          marginTop: "var(--space-16)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "var(--space-12)",
              marginBottom: "var(--space-12)",
            }}
          >
            {/* Column 1: Brand & Socials */}
            <div>
              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  marginBottom: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-2)",
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "var(--color-accent)",
                  }}
                />
                AR QR Generator
              </h3>
              <p
                className="text-small text-muted"
                style={{ lineHeight: 1.6, marginBottom: "var(--space-6)", maxWidth: 300 }}
              >
                An open, instant utility to turn your 3D GLB models into immersive AR experiences. Perfect for design portfolios, e-commerce, and education.
              </p>
              
              {/* Social links */}
              <div style={{ display: "flex", gap: "var(--space-3)" }}>
                {[
                  {
                    href: "https://www.linkedin.com/in/tanishq-joshi-9921b3285/",
                    label: "LinkedIn",
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                        <rect width="4" height="12" x="2" y="9"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    )
                  },
                  {
                    href: "https://www.instagram.com/tanishq_joshi_05",
                    label: "Instagram",
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                      </svg>
                    )
                  },
                  {
                    href: "mailto:tanishqjoshi200507@gmail.com",
                    label: "Email",
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2"/>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                      </svg>
                    )
                  }
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 38,
                      height: 38,
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-muted)",
                      background: "var(--color-surface)",
                      transition: "all var(--transition-base)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--color-accent)";
                      e.currentTarget.style.borderColor = "var(--color-accent-subtle)";
                      e.currentTarget.style.background = "var(--color-accent-soft)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--color-text-muted)";
                      e.currentTarget.style.borderColor = "var(--color-border)";
                      e.currentTarget.style.background = "var(--color-surface)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--color-text-subtle)",
                  marginBottom: "var(--space-4)",
                }}
              >
                Quick Actions
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {[
                  { label: "Upload New Model", href: "#upload" },
                  { label: "Interactive Demo", href: "/demo" },
                  { label: "Back to top", href: "#" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--color-text-muted)",
                        textDecoration: "none",
                        transition: "color var(--transition-fast)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--color-accent)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-muted)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Platform Trust */}
            <div>
              <h4
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "var(--color-text-subtle)",
                  marginBottom: "var(--space-4)",
                }}
              >
                Platform Trust
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                {[
                  { title: "No Account Required", desc: "Instantly create and share" },
                  { title: "Secure Cloud Storage", desc: "Decoupled from local servers" },
                  { title: "Universal WebXR", desc: "Android, iOS, and desktop ready" },
                ].map((item) => (
                  <li key={item.title}>
                    <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>{item.title}</div>
                    <div className="text-xs text-muted">{item.desc}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="divider" style={{ marginBottom: "var(--space-6)" }} />

          {/* Bottom section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "var(--space-4)",
            }}
          >
            <span className="text-xs text-muted">
              &copy; {new Date().getFullYear()} AR QR Generator by Tanishq Joshi. All rights reserved.
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
              <span className="text-xs text-subtle" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--color-success)",
                  }}
                />
                Database Storage Enabled
              </span>
              <span className="text-xs text-subtle">
                Powered by Google Model Viewer
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
