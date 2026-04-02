import { NextRequest, NextResponse } from "next/server";
import { photographerInfo } from "@/lib/mock-data";

// In production, this would read/write from the database
let settings = {
  id: "default",
  photographerName: photographerInfo.name,
  tagline: photographerInfo.tagline,
  bio: photographerInfo.bio,
  instagramUrl: photographerInfo.social.instagram,
  facebookUrl: photographerInfo.social.facebook,
  pinterestUrl: photographerInfo.social.pinterest,
  maintenanceMode: false,
};

// GET /api/settings
export async function GET() {
  try {
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

// PUT /api/settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    settings = { ...settings, ...body };

    // In production: await prisma.siteSettings.update(...)

    return NextResponse.json({
      message: "Settings updated",
      settings,
    });
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
