import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />
      <section
        style={{
          padding: "var(--space-32) 0",
          textAlign: "center",
        }}
      >
        <div className="container-narrow">
          <p
            style={{
              fontSize: "5rem",
              fontWeight: 900,
              letterSpacing: "-0.05em",
              color: "var(--color-border)",
              lineHeight: 1,
              marginBottom: "var(--space-6)",
            }}
          >
            404
          </p>
          <h1
            className="text-display"
            style={{ marginBottom: "var(--space-4)" }}
          >
            Model not found.
          </h1>
          <p
            className="text-subtitle"
            style={{ marginBottom: "var(--space-8)" }}
          >
            This AR experience doesn&apos;t exist or may have been removed.
          </p>
          <Link href="/" className="btn btn-primary btn-lg">
            Upload a New Model
          </Link>
        </div>
      </section>
    </div>
  );
}
