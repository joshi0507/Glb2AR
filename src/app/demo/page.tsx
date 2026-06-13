import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Demo — AR QR Generator",
  description:
    "See a live demonstration of the AR QR Generator with a sample 3D model.",
};

export default function DemoPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />

      <section style={{ padding: "var(--space-24) 0" }}>
        <div className="container-narrow">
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
            Live Demo
          </div>

          <h1 className="text-display" style={{ marginBottom: "var(--space-4)" }}>
            See it in action.
          </h1>
          <p
            className="text-subtitle"
            style={{ marginBottom: "var(--space-12)" }}
          >
            Upload a .glb file and instantly receive a full AR experience page
            with a downloadable QR code — no sign-up, no friction.
          </p>

          {/* Feature list */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "var(--space-4)",
              marginBottom: "var(--space-12)",
            }}
          >
            {[
              {
                icon: "📦",
                title: "GLB Support",
                desc: "Upload any .glb 3D model up to 50MB.",
              },
              {
                icon: "🌐",
                title: "Instant AR Page",
                desc: "Get a clean, shareable URL like /ar/your-model.",
              },
              {
                icon: "📱",
                title: "Android & iOS",
                desc: "Works via Scene Viewer, Quick Look, and WebXR.",
              },
              {
                icon: "🖨️",
                title: "QR Code",
                desc: "Download PNG or SVG QR codes in high resolution.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="card"
                style={{ padding: "var(--space-5)" }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "var(--space-3)" }}>
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    marginBottom: "var(--space-2)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {f.title}
                </h3>
                <p className="text-small text-muted" style={{ lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            <Link href="/#upload" className="btn btn-primary btn-lg">
              Upload Your Model
            </Link>
            <Link href="/" className="btn btn-secondary btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
