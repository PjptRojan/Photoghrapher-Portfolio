import { NextRequest, NextResponse } from "next/server";
import { mockPhotos } from "@/lib/mock-data";

// GET /api/photos?category=weddings&page=1&limit=12
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "all";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");

    // Try database first, fall back to mock data
    let photos = mockPhotos;

    if (category !== "all") {
      photos = photos.filter((p) => p.category === category);
    }

    photos = photos.filter((p) => !p.isHidden);

    const total = photos.length;
    const start = (page - 1) * limit;
    const paginatedPhotos = photos.slice(start, start + limit);

    return NextResponse.json({
      photos: paginatedPhotos,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: start + limit < total,
    });
  } catch (error) {
    console.error("Error fetching photos:", error);
    return NextResponse.json(
      { error: "Failed to fetch photos" },
      { status: 500 }
    );
  }
}

// POST /api/photos — Sync photos from Google Drive (admin only)
export async function POST() {
  try {
    // In production, this would call listPhotosFromDrive
    // and upsert photos into the database
    return NextResponse.json({
      message: "Sync completed",
      synced: 0,
    });
  } catch (error) {
    console.error("Error syncing photos:", error);
    return NextResponse.json(
      { error: "Failed to sync photos" },
      { status: 500 }
    );
  }
}

// PATCH /api/photos — Update photo properties (admin only)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, isFeatured, isHidden, category } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Photo ID is required" },
        { status: 400 }
      );
    }

    // In production, this would update the database
    return NextResponse.json({
      message: "Photo updated",
      photo: { id, isFeatured, isHidden, category },
    });
  } catch (error) {
    console.error("Error updating photo:", error);
    return NextResponse.json(
      { error: "Failed to update photo" },
      { status: 500 }
    );
  }
}
