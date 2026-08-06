import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: "Survey storage is not configured." },
        { status: 500 },
      );
    }

    const response = (await request.json()) as Record<string, unknown>;

    const insertResponse = await fetch(`${supabaseUrl}/rest/v1/survey_responses`, {
      method: "POST",
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        response,
        full_name: typeof response.contactName === "string" ? response.contactName : null,
        company_name: typeof response.companyName === "string" ? response.companyName : null,
        email: typeof response.contactEmail === "string" ? response.contactEmail : null,
        phone: typeof response.contactPhone === "string" ? response.contactPhone : null,
        preferred_contact_method:
          typeof response.preferredContactMethod === "string"
            ? response.preferredContactMethod
            : null,
      }),
    });

    if (!insertResponse.ok) {
      const details = await insertResponse.text();
      console.error("Supabase survey insert failed", insertResponse.status, details);
      return NextResponse.json(
        { error: "Could not save the survey response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Survey submission failed", error);
    return NextResponse.json(
      { error: "Could not save the survey response." },
      { status: 500 },
    );
  }
}
