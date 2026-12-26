/**
 * Server-side thank-you email via EmailJS REST API.
 * Uses the same VITE_EMAILJS_* env vars already on Vercel when present.
 */
export async function sendDonationThankYouEmailServer(receipt) {
  const serviceId = process.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const orgTemplateId = process.env.VITE_EMAILJS_ORG_TEMPLATE_ID?.trim();
  const publicKey = process.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (!receipt?.payerEmail || !serviceId || !templateId || !publicKey) {
    return false;
  }

  const gift =
    receipt.frequency === "monthly"
      ? `$${Number(receipt.amount).toFixed(2)}/month`
      : `$${Number(receipt.amount).toFixed(2)}`;
  const frequency = receipt.frequency === "monthly" ? "Monthly" : "One-time";
  const donorName = receipt.payerName || "Friend";
  const orgEmail = "Info@thelightuponlight.org";

  const donorParams = {
    to_email: receipt.payerEmail,
    to_name: donorName,
    from_name: "Light Upon Light",
    reply_to: orgEmail,
    org_email: orgEmail,
    amount: gift,
    frequency,
    transaction_id: receipt.transactionId,
    message: [
      `Dear ${donorName},`,
      "",
      `Thank you for your generous gift of ${gift} to Light Upon Light.`,
      "",
      "Your contribution helps us advance advocacy, accessibility, education, and equality for differently-abled people. We are deeply grateful for your support.",
      "",
      `Transaction ID: ${receipt.transactionId}`,
      "",
      "With love and light,",
      "Light Upon Light",
      orgEmail,
    ].join("\n"),
    subject: `Thank you for your ${gift} gift to Light Upon Light`,
  };

  const send = async (tid, params) => {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: tid,
        user_id: publicKey,
        template_params: params,
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`EmailJS ${res.status}: ${text}`);
    }
  };

  try {
    await send(templateId, donorParams);
  } catch (error) {
    console.error("Donation thank-you email failed:", error);
    return false;
  }

  if (orgTemplateId) {
    try {
      await send(orgTemplateId, {
        to_email: orgEmail,
        to_name: "Light Upon Light Team",
        donor_email: receipt.payerEmail,
        from_name: "Light Upon Light Donations",
        reply_to: receipt.payerEmail,
        org_email: orgEmail,
        amount: gift,
        frequency,
        transaction_id: receipt.transactionId,
        message: `New donation received from ${donorName} (${receipt.payerEmail}) for ${gift}.`,
        subject: `New donation: ${gift} from ${donorName}`,
      });
    } catch (error) {
      console.error("Donation organization notification failed:", error);
    }
  }

  return true;
}
