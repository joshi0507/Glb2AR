import { NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";

export async function POST(req: NextRequest) {
  try {
    const { url, slug } = await req.json();

    if (!url || !slug) {
      return NextResponse.json(
        { error: "URL and slug are required" },
        { status: 400 }
      );
    }

    // Generate QR as PNG data URL
    const qrPng = await QRCode.toDataURL(url, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 512,
      color: {
        dark: "#0a0a0a",
        light: "#ffffff",
      },
    });

    // Generate QR as SVG string
    const qrSvg = await QRCode.toString(url, {
      type: "svg",
      errorCorrectionLevel: "H",
      margin: 2,
      color: {
        dark: "#0a0a0a",
        light: "#ffffff",
      },
    });

    return NextResponse.json({
      success: true,
      png: qrPng,
      svg: qrSvg,
    });
  } catch (error) {
    console.error("[QR GENERATION ERROR]", error);
    return NextResponse.json(
      { error: "Failed to generate QR code" },
      { status: 500 }
    );
  }
}
