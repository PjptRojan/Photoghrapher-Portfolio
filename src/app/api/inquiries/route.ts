import { NextRequest, NextResponse } from "next/server";

// Mock inquiries storage (in production, use Prisma)
const inquiries: Array<{
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string | null;
  message: string;
  status: string;
  createdAt: string;
}> = [];

// GET /api/inquiries — List all inquiries (admin)
export async function GET() {
  try {
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json(
      { error: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}

// POST /api/inquiries — Create new inquiry from contact form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, eventType, eventDate, message } = body;

    // Validate required fields
    if (!name || !email || !eventType || !message) {
      return NextResponse.json(
        { error: "Name, email, event type, and message are required" },
        { status: 400 }
      );
    }

    const inquiry = {
      id: `inq_${Date.now()}`,
      name,
      email,
      phone: phone || "",
      eventType,
      eventDate: eventDate || null,
      message,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    inquiries.push(inquiry);

    // In production, save to database with Prisma:
    // await prisma.inquiry.create({ data: inquiry });

    // In production, send emails:
    // await sendEmail({
    //   to: email,
    //   subject: "Thank you for your inquiry!",
    //   html: getConfirmationEmailHtml(name, eventType),
    // });
    // await sendEmail({
    //   to: process.env.ADMIN_EMAIL!,
    //   subject: `New inquiry from ${name}`,
    //   html: getNotificationEmailHtml(name, email, phone, eventType, eventDate, message),
    // });

    return NextResponse.json(
      { message: "Inquiry submitted successfully", inquiry },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating inquiry:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}

// PATCH /api/inquiries — Update inquiry status (admin)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "ID and status are required" },
        { status: 400 }
      );
    }

    const inquiry = inquiries.find((i) => i.id === id);
    if (inquiry) {
      inquiry.status = status;
    }

    return NextResponse.json({
      message: "Inquiry updated",
      inquiry,
    });
  } catch (error) {
    console.error("Error updating inquiry:", error);
    return NextResponse.json(
      { error: "Failed to update inquiry" },
      { status: 500 }
    );
  }
}
