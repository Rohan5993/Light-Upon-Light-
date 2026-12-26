import {
  centsFromAmount,
  cors,
  getSiteOrigin,
  getStripe,
  readJsonBody,
} from "./_lib/stripe.js";

export default async function handler(req, res) {
  cors(res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST,OPTIONS");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  let frequency = "onetime";

  try {
    if (!process.env.STRIPE_SECRET_KEY?.trim()) {
      res.statusCode = 503;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          error:
            "Stripe is not configured yet. Add STRIPE_SECRET_KEY in Vercel environment variables.",
        }),
      );
      return;
    }

    const body = readJsonBody(req);
    frequency = body.frequency === "monthly" ? "monthly" : "onetime";
    const cents = centsFromAmount(body.amount);

    if (!cents) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Enter at least $1 to continue." }));
      return;
    }

    const stripe = getStripe();
    const origin = getSiteOrigin(req);
    const amountLabel = (cents / 100).toFixed(2);
    const productName =
      frequency === "monthly"
        ? "Monthly donation to Light Upon Light"
        : "Donation to Light Upon Light";
    const description =
      frequency === "monthly"
        ? `Light Upon Light monthly gift of $${amountLabel}`
        : `Light Upon Light one-time gift of $${amountLabel}`;

    const sessionParams = {
      mode: frequency === "monthly" ? "subscription" : "payment",
      // Charity Checkout: show "Donate" for both one-time and monthly (not "Subscribe").
      submit_type: "donate",
      billing_address_collection: "auto",
      customer_email: typeof body.email === "string" ? body.email || undefined : undefined,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: cents,
            product_data: {
              name: productName,
              description,
            },
            ...(frequency === "monthly"
              ? { recurring: { interval: "month" } }
              : {}),
          },
        },
      ],
      success_url: `${origin}/donate?success=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/donate?canceled=1`,
      metadata: {
        frequency,
        amount: amountLabel,
        organization: "Light Upon Light",
      },
      ...(frequency === "monthly"
        ? {
            subscription_data: {
              metadata: {
                frequency,
                amount: amountLabel,
                organization: "Light Upon Light",
              },
            },
          }
        : {
            payment_intent_data: {
              metadata: {
                frequency,
                amount: amountLabel,
                organization: "Light Upon Light",
              },
            },
          }),
    };

    const session = await stripe.checkout.sessions.create(sessionParams);

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ url: session.url, id: session.id }));
  } catch (error) {
    console.error("create-checkout-session error:", error);
    const raw = String(error?.message || "");
    const isPermission =
      /permission denied|does not have the required permissions|subscription_read|restricted key/i.test(
        raw,
      );
    res.statusCode = isPermission ? 403 : 500;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        error: isPermission
          ? frequency === "monthly"
            ? "Monthly donations need Subscriptions permissions on the Stripe API key. In Stripe Dashboard → Developers → API keys, edit the restricted key and enable Subscriptions (Read + Write), then try again."
            : "Stripe API key is missing required permissions. Edit the restricted key in Stripe Dashboard → Developers → API keys, or use the full Secret key (sk_live_…)."
          : error?.message || "Could not start Stripe Checkout. Please try again.",
      }),
    );
  }
}
