import { NextResponse } from "next/server";

const allowedRoles = new Set([
  "Structural Engineer",
  "Civil Engineer",
  "Architect",
  "BIM Specialist",
  "CAD Drafter",
  "Project Manager",
  "Other",
]);

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      typeof body.role !== "string" ||
      !allowedRoles.has(body.role) ||
      typeof body.companySize !== "string" ||
      typeof body.country !== "string" ||
      typeof body.drawingFrequency !== "string" ||
      !isStringArray(body.drawingFormats) ||
      body.drawingFormats.length === 0 ||
      typeof body.monthlyHours !== "string" ||
      !isStringArray(body.challenges) ||
      body.challenges.length === 0 ||
      !isStringArray(body.software) ||
      body.software.length === 0 ||
      typeof body.valueScore !== "string" ||
      !["1", "2", "3", "4", "5"].includes(body.valueScore) ||
      typeof body.earlyAccess !== "string"
    ) {
      return NextResponse.json({ error: "Some required answers are missing or invalid." }, { status: 400 });
    }

    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: "Survey storage has not been configured yet. Please contact the research team." },
        { status: 503 },
      );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/survey_responses`, {
      method: "POST",
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        role: body.role,
        company_size: body.companySize,
        country: body.country.trim().slice(0, 100),
        drawing_frequency: body.drawingFrequency,
        drawing_formats: body.drawingFormats,
        monthly_hours: body.monthlyHours,
        challenges: body.challenges,
        software: body.software,
        value_score: Number(body.valueScore),
        early_access: body.earlyAccess,
        email: email || null,
        comments: typeof body.comments === "string" ? body.comments.trim().slice(0, 1500) || null : null,
        consent_to_contact: Boolean(body.consentToContact && email),
      }),
    });

    if (!response.ok) {
      console.error("Supabase survey insert failed", response.status, await response.text());
      return NextResponse.json({ error: "We could not save your response. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Survey submission failed", error);
    return NextResponse.json({ error: "Invalid survey submission." }, { status: 400 });
  }
}
