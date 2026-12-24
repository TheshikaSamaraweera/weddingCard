import { NextResponse } from "next/server";

// Set these in Vercel (Project Settings > Environment Variables). There is
// deliberately no default form, so replies can never land in another couple's.
const {
  GOOGLE_FORM_URL, // https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
  GOOGLE_FORM_ENTRY_NAME, // entry.<number>
  GOOGLE_FORM_ENTRY_ATTENDANCE,
  GOOGLE_FORM_ENTRY_MESSAGE,
} = process.env;

export async function POST(request: Request) {
  if (
    !GOOGLE_FORM_URL ||
    !GOOGLE_FORM_ENTRY_NAME ||
    !GOOGLE_FORM_ENTRY_ATTENDANCE ||
    !GOOGLE_FORM_ENTRY_MESSAGE
  ) {
    console.error("RSVP rejected: the Google Form is not configured.");
    return NextResponse.json({ error: "RSVP is not configured" }, { status: 503 });
  }

  try {
    const { name, attendance, message } = await request.json();

    const response = await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        [GOOGLE_FORM_ENTRY_NAME]: name || "No Name Provided",
        [GOOGLE_FORM_ENTRY_ATTENDANCE]:
          attendance === "attending" ? "Attending" : "Not Attending (Blessings)",
        [GOOGLE_FORM_ENTRY_MESSAGE]: message || "",
      }),
    });

    if (!response.ok) {
      throw new Error(`Google Forms responded with ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error submitting RSVP:", error);
    return NextResponse.json({ error: "Failed to submit RSVP" }, { status: 502 });
  }
}
