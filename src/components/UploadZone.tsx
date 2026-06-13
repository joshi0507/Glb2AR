"use client";

import { useState, useCallback, useRef } from "react";
import type { UploadResult } from "@/app/page";

type UploadState = "idle" | "uploading" | "processing" | "success" | "error";

interface UploadZoneProps {
  onSuccess: (result: UploadResult) => void;
}

export default function UploadZone({ onSuccess }: UploadZoneProps) {
  const [state, setState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (selectedFile: File) => {
      // Client-side validation
      if (!selectedFile.name.toLowerCase().endsWith(".glb")) {
        setError("Only .glb files are supported.");
        setState("error");
        return;
      }

      const maxMB = parseInt(process.env.NEXT_PUBLIC_MAX_SIZE_MB || "50");
      if (selectedFile.size > maxMB * 1024 * 1024) {
        setError(`File exceeds the ${maxMB}MB limit.`);
        setState("error");
        return;
      }

      setFile(selectedFile);
      setError(null);
      setState("uploading");
      setProgress(0);

      try {
        const formData = new FormData();
        formData.append("file", selectedFile);

        const result = await new Promise<UploadResult>((resolve, reject) => {
          const xhr = new XMLHttpRequest();

          xhr.upload.addEventListener("progress", (e) => {
            if (e.lengthComputable) {
              const pct = Math.round((e.loaded / e.total) * 80);
              setProgress(pct);
            }
          });

          xhr.addEventListener("load", async () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              setState("processing");
              setProgress(90);
              await new Promise<void>((r) => setTimeout(r, 700));
              setProgress(100);

              try {
                const data = JSON.parse(xhr.responseText) as UploadResult;
                resolve(data);
              } catch {
                reject(new Error("Invalid response from server"));
              }
            } else {
              try {
                const errData = JSON.parse(xhr.responseText);
                reject(new Error(errData.error || "Upload failed"));
              } catch {
                reject(new Error(`Upload failed (${xhr.status})`));
              }
            }
          });

          xhr.addEventListener("error", () =>
            reject(new Error("Network error. Check your connection."))
          );
          xhr.addEventListener("abort", () => reject(new Error("Upload aborted.")));

          xhr.open("POST", "/api/upload");
          xhr.send(formData);
        });

        setState("success");
        onSuccess(result);
      } catch (err) {
        setState("error");
        setError(
          err instanceof Error ? err.message : "Upload failed. Please try again."
        );
      }
    },
    [onSuccess]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = e.target.files?.[0];
      if (selected) handleFile(selected);
    },
    [handleFile]
  );

  const isActive = state === "uploading" || state === "processing";

  return (
    <div>
      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload GLB file"
        onClick={() => !isActive && fileInputRef.current?.click()}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") &&
          !isActive &&
          fileInputRef.current?.click()
        }
        onDragOver={(e) => {
          e.preventDefault();
          if (!isActive) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        style={{
          position: "relative",
          border: `2px dashed ${
            dragOver
              ? "var(--color-accent)"
              : error
              ? "var(--color-error)"
              : state === "success"
              ? "var(--color-success)"
              : "var(--color-border)"
          }`,
          borderRadius: "var(--radius-xl)",
          padding: "var(--space-16) var(--space-8)",
          textAlign: "center",
          cursor: isActive ? "default" : "pointer",
          background: dragOver ? "var(--color-accent-soft)" : "var(--color-surface)",
          transition: "all var(--transition-base)",
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".glb"
          onChange={handleInputChange}
          style={{ display: "none" }}
          id="glb-file-input"
          aria-label="Select GLB file"
        />

        {/* Icon */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "var(--radius-lg)",
            background: dragOver ? "var(--color-accent)" : "var(--color-surface-2)",
            border: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto var(--space-6)",
            transition: "all var(--transition-base)",
          }}
        >
          {isActive ? (
            <div
              style={{
                width: 24,
                height: 24,
                border: "2.5px solid var(--color-accent)",
                borderTopColor: "transparent",
                borderRadius: "50%",
              }}
              className="animate-spin"
            />
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke={dragOver ? "white" : "var(--color-text-muted)"}
              strokeWidth="1.75"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          )}
        </div>

        {/* Idle state */}
        {state === "idle" && (
          <>
            <p
              style={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                color: "var(--color-text)",
                marginBottom: "var(--space-2)",
              }}
            >
              Drop your .glb file here
            </p>
            <p
              className="text-small text-muted"
              style={{ marginBottom: "var(--space-6)" }}
            >
              or click to browse &mdash; up to{" "}
              {process.env.NEXT_PUBLIC_MAX_SIZE_MB || "50"}MB
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
                padding: "0.375rem 0.75rem",
                borderRadius: "var(--radius-sm)",
                background: "var(--color-surface-2)",
                border: "1px solid var(--color-border)",
              }}
            >
              <span
                style={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                }}
              >
                .glb
              </span>
            </div>
          </>
        )}

        {/* Uploading / Processing */}
        {(state === "uploading" || state === "processing") && (
          <>
            <p
              style={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                marginBottom: "var(--space-2)",
              }}
            >
              {state === "uploading" ? "Uploading..." : "Processing..."}
            </p>
            {file && (
              <p
                className="text-small text-muted"
                style={{ marginBottom: "var(--space-6)" }}
              >
                {file.name} &middot;{" "}
                {(file.size / (1024 * 1024)).toFixed(1)} MB
              </p>
            )}
            <div
              style={{
                height: 4,
                background: "var(--color-surface-2)",
                borderRadius: 9999,
                overflow: "hidden",
                maxWidth: 320,
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "var(--color-accent)",
                  borderRadius: 9999,
                  transition: "width 0.3s ease",
                }}
              />
            </div>
            <p
              className="text-xs text-subtle"
              style={{ marginTop: "var(--space-2)" }}
            >
              {progress}%
            </p>
          </>
        )}

        {/* Error state */}
        {state === "error" && (
          <>
            <p
              style={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                color: "var(--color-error)",
                marginBottom: "var(--space-2)",
              }}
            >
              Upload Failed
            </p>
            <p
              className="text-small text-muted"
              style={{ marginBottom: "var(--space-6)" }}
            >
              {error}
            </p>
            <button
              className="btn btn-secondary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                setState("idle");
                setError(null);
                setFile(null);
              }}
            >
              Try Again
            </button>
          </>
        )}
      </div>

      {/* Feature badges */}
      {state === "idle" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--space-4)",
            marginTop: "var(--space-6)",
          }}
        >
          {[
            { icon: "🔒", label: "Secure Upload" },
            { icon: "⚡", label: "Instant AR Page" },
            { icon: "📱", label: "QR Code Ready" },
          ].map((f) => (
            <div
              key={f.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-2)",
                padding: "var(--space-3) var(--space-4)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--color-border)",
                background: "var(--color-surface)",
              }}
            >
              <span style={{ fontSize: "1rem" }}>{f.icon}</span>
              <span className="text-small" style={{ fontWeight: 500 }}>
                {f.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
