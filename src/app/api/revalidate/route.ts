/**
 * Homeokriti API Route — Sanity.io On-Demand ISR Revalidation Webhook
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * POST /api/revalidate
 * Protected by `SANITY_REVALIDATE_SECRET`. Supports both Sanity Webhook HMAC
 * signatures (`sanity-webhook-signature` verified via `next-sanity/webhook`)
 * and direct secret headers (`x-revalidate-secret` or `Authorization: Bearer`)
 * for safe manual / CI cache invalidation across Next.js 16 Cache Components.
 */
import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

interface SanityWebhookPayload {
  _id?: string;
  _type?: string;
  slug?: string | { current?: string };
}

function timingSafeSecretMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

function extractDirectSecret(request: NextRequest): string | null {
  const headerSecret = request.headers.get("x-revalidate-secret")?.trim();
  if (headerSecret) return headerSecret;

  const authHeader = request.headers.get("authorization")?.trim();
  if (authHeader && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, "").trim();
  }

  const querySecret = request.nextUrl.searchParams.get("secret")?.trim();
  return querySecret || null;
}

function extractSlug(payload: SanityWebhookPayload | null): string | null {
  if (!payload?.slug) return null;
  if (typeof payload.slug === "string") {
    return payload.slug.trim() || null;
  }
  if (typeof payload.slug === "object" && typeof payload.slug.current === "string") {
    return payload.slug.current.trim() || null;
  }
  return null;
}

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  if (!expectedSecret) {
    return NextResponse.json(
      {
        revalidated: false,
        error: "SANITY_REVALIDATE_SECRET is not configured on the server.",
      },
      { status: 503 },
    );
  }

  const hasSanitySignature = Boolean(
    request.headers.get("sanity-webhook-signature"),
  );

  let payload: SanityWebhookPayload | null = null;

  if (hasSanitySignature) {
    try {
      const parsed = await parseBody<SanityWebhookPayload>(
        request,
        expectedSecret,
        true,
      );
      if (!parsed.isValidSignature) {
        return NextResponse.json(
          { revalidated: false, error: "Invalid Sanity webhook signature." },
          { status: 401 },
        );
      }
      payload = parsed.body;
    } catch {
      return NextResponse.json(
        { revalidated: false, error: "Unable to parse signed webhook body." },
        { status: 400 },
      );
    }
  } else {
    const providedSecret = extractDirectSecret(request);
    if (
      !providedSecret ||
      !timingSafeSecretMatch(providedSecret, expectedSecret)
    ) {
      return NextResponse.json(
        { revalidated: false, error: "Unauthorized revalidation request." },
        { status: 401 },
      );
    }

    try {
      const rawText = await request.text();
      payload = rawText.trim()
        ? (JSON.parse(rawText) as SanityWebhookPayload)
        : null;
    } catch {
      payload = null;
    }
  }

  const documentType = payload?._type?.trim() || "all";
  const slug = extractSlug(payload);

  const revalidatedTags: string[] = ["sanity-content"];
  const revalidatedPaths: string[] = ["/", "/treatments"];

  revalidateTag("sanity-content", { expire: 0 });

  if (documentType === "siteSettings" || documentType === "all") {
    revalidateTag("site-settings", { expire: 0 });
    revalidatedTags.push("site-settings");
    revalidatePath("/", "layout");
    revalidatedPaths.push("/(layout)");
  }

  if (documentType === "homePage" || documentType === "all") {
    revalidateTag("home-page", { expire: 0 });
    revalidatedTags.push("home-page");
  }

  if (documentType === "disease" || documentType === "all") {
    revalidateTag("diseases", { expire: 0 });
    revalidatedTags.push("diseases");

    if (slug) {
      const slugTag = `disease-${slug}`;
      const slugPath = `/treatments/${slug}`;
      revalidateTag(slugTag, { expire: 0 });
      revalidatePath(slugPath);
      revalidatedTags.push(slugTag);
      revalidatedPaths.push(slugPath);
    } else {
      revalidatePath("/treatments/[slug]", "page");
      revalidatedPaths.push("/treatments/[slug]");
    }

    revalidatePath("/sitemap.xml");
    revalidatedPaths.push("/sitemap.xml");
  }

  if (documentType === "testimonial" || documentType === "all") {
    revalidateTag("testimonials", { expire: 0 });
    revalidatedTags.push("testimonials");

    if (documentType === "testimonial") {
      revalidatePath("/treatments/[slug]", "page");
      revalidatedPaths.push("/treatments/[slug]");
    }
  }

  revalidatePath("/");
  revalidatePath("/treatments");

  return NextResponse.json(
    {
      revalidated: true,
      documentType,
      slug,
      revalidatedTags,
      revalidatedPaths,
      now: new Date().toISOString(),
    },
    { status: 200 },
  );
}
