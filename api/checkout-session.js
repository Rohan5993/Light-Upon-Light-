import { cors, getStripe } from "./_lib/stripe.js";

export default async function handler(req, res) {
  cors(res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Allow", "GET,OPTIONS");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }

  try {
    if (!process.env.STRIPE_SECRET_KEY?.trim()) {
      res.statusCode = 503;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Stripe is not configured yet." }));
      return;
    }

    const url = new URL(req.url, "https://thelightuponlight.org");
    const sessionId = url.searchParams.get("session_id") || url.searchParams.get("id");
    if (!sessionId) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Missing session_id" }));
      return;
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent", "subscription", "customer"],
    });

    const frequency =
      session.metadata?.frequency === "monthly" || session.mode === "subscription"
        ? "monthly"
        : "onetime";

    const amountTotal =
      typeof session.amount_total === "number"
        ? session.amount_total / 100
        : Number(session.metadata?.amount || 0);

    const customerDetails = session.customer_details || {};
    const payerName = customerDetails.name || "Friend";
    const payerEmail = customerDetails.email || session.customer_email || "";

    const transactionId =
      (typeof session.payment_intent === "object" && session.payment_intent?.id) ||
      (typeof session.subscription === "object" && session.subscription?.id) ||
      session.id;

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        id: session.id,
        status: session.status,
        payment_status: session.payment_status,
        amount: amountTotal,
        frequency,
        payerName,
        payerEmail,
        transactionId,
      }),
    );
  } catch (error) {
    console.error("checkout-session error:", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: error?.message || "Could not load checkout session." }));
  }
}
