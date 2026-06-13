import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { connectDB } from "@/lib/db";
import Model3D from "@/models/Model3D";
import ARViewer from "@/components/ARViewer";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate SEO metadata dynamically per model
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    await connectDB();
    const model = await Model3D.findOne({ slug });
    if (!model) return { title: "Model Not Found" };

    const headersList = await headers();
    const host = headersList.get("x-forwarded-host") || headersList.get("host") || "localhost:3000";
    const proto = headersList.get("x-forwarded-proto") || "http";
    const baseUrl = `${proto}://${host}`;

    const title = `${model.name} — AR Viewer`;
    const description = `View ${model.name} in Augmented Reality. Tap to place it in your real-world environment.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url: `${baseUrl}/ar/${slug}`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch {
    return { title: "AR Viewer" };
  }
}

export default async function ARPage({ params }: Props) {
  const { slug } = await params;

  await connectDB();
  const model = await Model3D.findOne({ slug });

  if (!model) notFound();

  // Increment view count (non-blocking)
  Model3D.findByIdAndUpdate(model._id, { $inc: { viewCount: 1 } }).exec();

  const headersList = await headers();
  const host = headersList.get("x-forwarded-host") || headersList.get("host") || "localhost:3000";
  const proto = headersList.get("x-forwarded-proto") || "http";
  const baseUrl = `${proto}://${host}`;

  const rawStorageUrl = model.storageUrl.startsWith("/uploads/")
    ? `/api/models/${model.slug}/file.glb`
    : model.storageUrl;

  const modelData = {
    id: model._id.toString(),
    slug: model.slug,
    name: model.name,
    storageUrl: `${baseUrl}${rawStorageUrl}`,
    arPageUrl: `${baseUrl}/ar/${model.slug}`,
    viewCount: model.viewCount,
  };

  return <ARViewer model={modelData} />;
}
