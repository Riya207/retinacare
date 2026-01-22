import { NextResponse } from "next/server";
import { writeClient } from "@/lib/sanity/client";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service?: string;
  surgeryDate?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json();

    if (!data.name || !data.email || !data.phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 },
      );
    }

    const result = await writeClient.create({
      _type: "contactSubmission",
      name: data.name,
      email: data.email,
      phone: data.phone,
      service: data.service || undefined,
      surgeryDate: data.surgeryDate || undefined,
      message: data.message || undefined,
      submittedAt: new Date().toISOString(),
      status: "new",
    });

    return NextResponse.json(
      { success: true, id: result._id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact form submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again." },
      { status: 500 },
    );
  }
}
