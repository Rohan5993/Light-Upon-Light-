import { getStripe } from "./_lib/stripe.js";
import { sendDonationThankYouEmailServer } from "./_lib/sendDonationEmail.js";

// Keep raw body for Stripe signature verification (Vercel/Node style).
export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === "string") return Buffer.from(req.body);
  if (req.body && typeof req.body === "object") {
    return Buffer.from(JSON.stringify(req.body));
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

function receiptFromSession(session) {
  const frequency =
    session.metadata?.frequency === "monthly" || session.mode === "subscription"
      ? "monthly"
      : "onetime";
  const amount =
    typeof session.amount_total === "number"
      ? session.amount_total / 100
      : Number(session.metadata?.amount || 0);
  const payerName = session.customer_details?.name || "Friend";
  const payerEmail = session.customer_details?.email || session.customer_email || "";
  const transactionId =
    (typeof session.payment_intent === "string" && session.payment_intent) ||
    (typeof session.subscription === "string" && session.subscription) ||
    session.id;

  return {
    amount,
    frequency,
    payerName,
    payerEmail,
    transactionId,
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end("Method not allowed");
    return;
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!process.env.STRIPE_SECRET_KEY?.trim()) {
    res.statusCode = 503;
    res.end("Stripe is not configured");
    return;
  }

  const stripe = getStripe();
  let event;

  try {
    const rawBody = await readRawBody(req);
    const signature = req.headers["stripe-signature"];

    if (webhookSecret && signature) {
      event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    } else {
      // Fallback when webhook secret is not set yet (signature not verified).
      event = JSON.parse(rawBody.toString("utf8"));
      console.warn("stripe-webhook: STRIPE_WEBHOOK_SECRET missing; event accepted without verify");
    }
  } catch (error) {
    console.error("stripe-webhook signature error:", error);
    res.statusCode = 400;
    res.end(`Webhook Error: ${error.message}`);
    return;
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.payment_status === "paid" || session.status === "complete") {
        const receipt = receiptFromSession(session);
        await sendDonationThankYouEmailServer(receipt);
      }
    }
  } catch (error) {
    console.error("stripe-webhook handler error:", error);
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ received: true }));
}
