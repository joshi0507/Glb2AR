import { createHash } from "crypto";

/**
 * Creates an anonymized hash of an IP address for privacy-safe analytics.
 */
export function hashIP(ip: string): string {
  return createHash("sha256").update(ip + process.env.IP_SALT || "ar-qr-salt").digest("hex").slice(0, 16);
}

/**
 * Extracts the real IP from a Next.js request, supporting proxies.
 */
export function getIPFromHeaders(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Formats a file size in bytes to a human-readable string.
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Validates that a file has a .glb extension by checking its magic bytes
 * GLB files start with 0x676C5446 ("glTF")
 */
export function isValidGLB(buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  return (
    buffer[0] === 0x67 &&
    buffer[1] === 0x6c &&
    buffer[2] === 0x54 &&
    buffer[3] === 0x46
  );
}
