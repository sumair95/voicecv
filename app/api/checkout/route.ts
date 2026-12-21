import { getStripe } from "@/lib/stripe";
import { getAuthContext } from "@/lib/api/auth";
import { handle } from "@/lib/api/handle";
import { badRequest, ok, unauthorized } from "@/lib/api/respond";
import { LIMITS, take } from "@/lib/rate-limit";
import { NextResponse } from "next/server";
import { logEvent } from "@/lib/analytics-server";
import {
  PREMIUM_PRICE_USD_CENTS,
  CV_PACK_PRICE_USD_CENTS,
  CV_PACK_CREDITS,
  FORMAL_PHOTO_PRICE_USD_CENTS,
  FORMAL_PHOTO_CREDITS,
  type PackId,
} from "@/lib/premium";

export const runtime = "nodejs";

const PACKS: Record<PackId, { cents: number; name: string; description: string }> = {
  cv: {
    cents: CV_PACK_PRICE_USD_CENTS,
    name: "VoiceCV — More CVs",
    description: `Create ${CV_PACK_CREDITS} additional CVs`,
  },
  premium: {
    cents: PREMIUM_PRICE_USD_CENTS,
    name: "VoiceCV Premium Pack",
    description:
      "2 premium-template CVs (Classic & Executive) + 1 professional cover letter + 3 more CVs",
  },
  photo: {
    cents: FORMAL_PHOTO_PRICE_USD_CENTS,
    name: "VoiceCV — Professional Photo Enhancement",
    description: `AI photo enhancement — a suited or naturally-retouched headshot (${FORMAL_PHOTO_CREDITS} photos)`,
  },
};

// Creates a Stripe Checkout Session for the chosen pack and returns its URL.
// Entitlement is granted only by the webhook after Stripe confirms payment.
export const POST = handle("checkout", async ({ req, log }) => {
  const { user, supabase } = await getAuthContext(req);
  if (!user) return unauthorized();

  const rate = await take(`checkout:${user.id}`, LIMITS.checkout);
  if (!rate.ok) {
    return NextResponse.json(
      { error: "Too many checkout attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rate.resetAt - Date.now()) / 1000)) } },
    );
  }
  const body = (await req.json().catch(() => ({}))) as { pack?: string };
  // Strict enum — "__proto__"/"constructor" previously passed a truthiness
  // check on PACKS and 500'd on undefined price fields (audit P1 #12).
  const PACK_IDS: PackId[] = ["cv", "premium", "photo"];
  if (body.pack !== undefined && !PACK_IDS.includes(body.pack as PackId)) {
    return badRequest("Invalid pack");
  }
  const pack: PackId = (body.pack as PackId | undefined) ?? "premium";
  const info = PACKS[pack];

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://vocv.app";
  // Photo is bought from the Profile page — send the user back there.
  const returnPath = pack === "photo" ? "/profile" : "/dashboard";
  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: info.cents,
          product_data: { name: info.name, description: info.description },
        },
      },
    ],
    client_reference_id: user.id,
    metadata: { user_id: user.id, pack },
    success_url: `${appUrl}${returnPath}?premium=success`,
    cancel_url: `${appUrl}${returnPath}?premium=cancel`,
  });

  await logEvent(supabase, user.id, "checkout_started", { pack });
  log.info("checkout session created", { userId: user.id, pack, sessionId: session.id });
  return ok({ url: session.url });
});
