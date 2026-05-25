import { NextResponse } from "next/server";
import { getInquiries } from "@/lib/db";

export async function GET() {
  try {
    const inquiries = await getInquiries();

    const headers = ["ID", "Name", "WhatsApp", "Program", "Level", "Goal", "Status", "Date"];
    const rows = inquiries.map((i) => [
      i.id || i._id || "",
      `"${i.name}"`,
      i.whatsappNumber,
      `"${i.programInterest}"`,
      `"${i.currentLevel}"`,
      `"${i.learningGoal.replace(/"/g, "'")}"`,
      i.status,
      new Date(i.createdAt).toLocaleDateString("en-IN"),
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="inquiries-${Date.now()}.csv"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to export" }, { status: 500 });
  }
}
