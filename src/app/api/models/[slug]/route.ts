import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Model3D from "@/models/Model3D";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    const model = await Model3D.findOneAndUpdate(
      { slug },
      { $inc: { viewCount: 1 } },
      { new: true }
    );

    if (!model) {
      return NextResponse.json({ error: "Model not found" }, { status: 404 });
    }

    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "localhost:3000";
    const proto = req.headers.get("x-forwarded-proto") || "http";
    const baseUrl = `${proto}://${host}`;

    const rawStorageUrl = model.storageUrl.startsWith("/uploads/")
      ? `/api/models/${model.slug}/file.glb`
      : model.storageUrl;

    return NextResponse.json({
      id: model._id.toString(),
      slug: model.slug,
      name: model.name,
      originalFilename: model.originalFilename,
      storageUrl: rawStorageUrl,
      viewCount: model.viewCount,
      scanCount: model.scanCount,
      arLaunchCount: model.arLaunchCount,
      arPageUrl: `${baseUrl}/ar/${model.slug}`,
      createdAt: model.createdAt,
    });
  } catch (error) {
    console.error("[MODEL FETCH ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch model" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;
    const body = await req.json();

    const update: Record<string, unknown> = {};
    if (body.incrementScan) update["$inc"] = { scanCount: 1 };
    if (body.incrementArLaunch)
      update["$inc"] = { ...((update["$inc"] as object) || {}), arLaunchCount: 1 };

    const model = await Model3D.findOneAndUpdate({ slug }, update, { new: true });

    if (!model) {
      return NextResponse.json({ error: "Model not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[MODEL UPDATE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to update model" },
      { status: 500 }
    );
  }
}
