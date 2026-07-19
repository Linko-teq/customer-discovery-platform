import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    supabaseUrlConfigured: Boolean(process.env.SUPABASE_URL),
    supabaseAnonKeyConfigured: Boolean(process.env.SUPABASE_ANON_KEY),
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown",
  });
}
