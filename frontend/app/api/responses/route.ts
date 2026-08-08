import { NextResponse } from "next/server";

const DEFAULT_SUPABASE_URL = "https://ehzpsywchibractizpvq.supabase.co";
const DEFAULT_SUPABASE_KEY = "sb_publishable_ol-9G6RRMn7ZRetlSSiJaA_vtzixfe6";

function cleanOptional(value: unknown, max: number) {
  if (typeof value !== "string") return null;
  const cleaned = value.trim().slice(0, max);
  return cleaned || null;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const response = body?.response;

    if (!response || typeof response !== "object" || Array.isArray(response)) {
      return NextResponse.json({ error: "Survey response is missing or invalid." }, { status: 400 });
    }

    const serialized = JSON.stringify(response);
    if (serialized.length > 100_000) {
      return NextResponse.json({ error: "Survey response is too large." }, { status: 413 });
    }

    const supabaseUrl = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_KEY;

    const insert = await fetch(`${supabaseUrl}/rest/v1/survey_responses`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        response,
        full_name: cleanOptional(response.contactName, 200),
        company_name: cleanOptional(response.companyName, 200),
        email: cleanOptional(response.contactEmail, 320),
        phone: cleanOptional(response.contactPhone, 80),
        preferred_contact_method: cleanOptional(response.preferredContactMethod, 80),
      }),
      cache: "no-store",
    });

    if (!insert.ok) {
      const detail = await insert.text();
      console.error("Supabase survey insert failed", insert.status, detail);
      return NextResponse.json({ error: "We could not save your response. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Survey submission failed", error);
    return NextResponse.json({ error: "Invalid survey submission." }, { status: 400 });
  }
}
