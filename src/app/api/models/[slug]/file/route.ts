import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { connectDB } from "@/lib/db";
import Model3D from "@/models/Model3D";
import { getGridFSStream } from "@/lib/gridfs";
import { Readable } from "stream";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    const model = await Model3D.findOne({ slug });

    if (!model) {
      return new Response("Model not found", { status: 404 });
    }

    if (model.gridfsId) {
      try {
        const stream = await getGridFSStream(model.gridfsId);
        // Convert Node.js readable stream to Web ReadableStream
        const webStream = Readable.toWeb(stream) as any;
        return new Response(webStream, {
          headers: {
            "Content-Type": "model/gltf-binary",
            "Content-Length": model.fileSize.toString(),
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      } catch (err) {
        console.error("[GRIDFS READ ERROR]", err);
        return new Response("File not found in database", { status: 404 });
      }
    }

    // Fallback to disk storage for older files
    if (model.storagePath) {
      try {
        const fileBuffer = await readFile(model.storagePath);
        return new Response(fileBuffer, {
          headers: {
            "Content-Type": "model/gltf-binary",
            "Content-Length": fileBuffer.length.toString(),
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      } catch (err) {
        console.error("[GLB FILE READ ERROR]", err);
        return new Response("File not found on disk", { status: 404 });
      }
    }

    return new Response("No file source available", { status: 404 });
  } catch (error) {
    console.error("[GLB SERVICE ERROR]", error);
    return new Response("Internal server error", { status: 500 });
  }
}
