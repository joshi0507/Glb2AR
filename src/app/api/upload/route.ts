import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Model3D from "@/models/Model3D";
import { generateSlug, makeUniqueSlug } from "@/lib/slug";
import { hashIP, getIPFromHeaders, isValidGLB, formatFileSize } from "@/lib/utils";
import { uploadToGridFS } from "@/lib/gridfs";

const MAX_SIZE = parseInt(process.env.MAX_FILE_SIZE_MB || "50") * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate extension
    if (!file.name.toLowerCase().endsWith(".glb")) {
      return NextResponse.json(
        { error: "Only .glb files are supported" },
        { status: 400 }
      );
    }

    // Validate size
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: `File too large. Maximum size is ${process.env.MAX_FILE_SIZE_MB || "50"}MB` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Validate GLB magic bytes
    if (!isValidGLB(buffer)) {
      return NextResponse.json(
        { error: "Invalid GLB file. File does not match GLB format." },
        { status: 400 }
      );
    }

    // Generate slug
    const baseSlug = generateSlug(file.name);
    if (!baseSlug) {
      return NextResponse.json(
        { error: "Could not generate a valid URL slug from the filename" },
        { status: 400 }
      );
    }

    // Check for existing slugs to ensure uniqueness
    const existingModels = await Model3D.find(
      { slug: new RegExp(`^${baseSlug}(-\\d+)?$`) },
      { slug: 1 }
    );
    const existingSlugs = existingModels.map((m) => m.slug);
    const slug = makeUniqueSlug(baseSlug, existingSlugs);

    // Save file to MongoDB GridFS
    const gridfsId = await uploadToGridFS(buffer, file.name);

    const storageUrl = `/api/models/${slug}/file.glb`;
    
    // Dynamically get the base URL from request headers to support dynamic tunnels and local IPs automatically
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "localhost:3000";
    const proto = req.headers.get("x-forwarded-proto") || "http";
    const baseUrl = `${proto}://${host}`;

    // Create DB record
    const ipHash = hashIP(getIPFromHeaders(req.headers));
    const modelName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");

    const model = await Model3D.create({
      name: modelName,
      slug,
      originalFilename: file.name,
      gridfsId,
      storagePath: `gridfs://${gridfsId}`,
      storageUrl,
      fileSize: file.size,
      ipHash,
    });

    return NextResponse.json({
      success: true,
      id: model._id.toString(),
      slug: model.slug,
      name: model.name,
      originalFilename: model.originalFilename,
      storageUrl: model.storageUrl,
      fileSize: formatFileSize(model.fileSize),
      arPageUrl: `${baseUrl}/ar/${model.slug}`,
      createdAt: model.createdAt,
    });
  } catch (error) {
    console.error("[UPLOAD ERROR]", error);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
