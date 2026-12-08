/**
 * Homeokriti API Route — Keep-Alive & Database Connectivity Health Check
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * GET /api/health
 * Executes a lightweight read query (`SELECT id FROM public.doctors LIMIT 1`)
 * via the server Supabase client (with safe fallback when env vars are unset)
 * so both Vercel serverless functions and Supabase Free Tier stay warm.
 */
import { connection, NextResponse } from "next/server";
import { getDemoStore, getSupabaseServerClient } from "@/lib/supabase";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
} as const;

export async function GET() {
  // With Next.js 16 `cacheComponents: true`, `dynamic` and `revalidate` segment
  // exports are disallowed; `connection()` forces per-request execution.
  await connection();

  try {
    const supabase = getSupabaseServerClient();

    if (!supabase) {
      // Safe fallback when Supabase environment variables are absent or placeholders
      const hasFallbackStore = getDemoStore().doctors.length > 0;
      if (!hasFallbackStore) {
        throw new Error("Local fallback practitioner store is unavailable.");
      }

      return NextResponse.json(
        {
          status: "ok",
          service: "homeokriti-app",
          db: "fallback",
          timestamp: new Date().toISOString(),
        },
        {
          status: 200,
          headers: NO_CACHE_HEADERS,
        },
      );
    }

    const { error } = await supabase
      .from("doctors")
      .select("id")
      .limit(1)
      .abortSignal(AbortSignal.timeout(8000));

    if (error) {
      throw new Error(error.message || "Supabase health check query failed.");
    }

    return NextResponse.json(
      {
        status: "ok",
        service: "homeokriti-app",
        db: "connected",
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: NO_CACHE_HEADERS,
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database health check failed.";

    return NextResponse.json(
      {
        status: "error",
        service: "homeokriti-app",
        db: "disconnected",
        error: message,
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: NO_CACHE_HEADERS,
      },
    );
  }
}
