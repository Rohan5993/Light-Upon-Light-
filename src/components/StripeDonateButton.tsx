import { useState } from "react";

export type StripeDonateButtonProps = {
  amount: number;
  frequency: "monthly" | "onetime";
  disabled?: boolean;
  onError?: (message: string) => void;
};

export function StripeDonateButton({
  amount,
  frequency,
  disabled,
  onError,
}: StripeDonateButtonProps) {
  const [loading, setLoading] = useState(false);

  const startCheckout = async () => {
    if (disabled || loading) return;
    if (amount < 1) {
      onError?.("Enter at least $1 to continue with Stripe.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not start Stripe Checkout.");
      }
      window.location.assign(data.url);
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Could not start Stripe Checkout. Please try again.";
      onError?.(message);
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={startCheckout}
      disabled={disabled || loading}
      className="w-full rounded-xl bg-[#635BFF] hover:bg-[#4F46E5] disabled:opacity-50 disabled:pointer-events-none text-white font-black text-sm sm:text-base py-3.5 px-4 transition-colors shadow-lg shadow-indigo-200/60"
    >
      {loading
        ? "Redirecting to Stripe…"
        : frequency === "monthly"
          ? `Donate $${amount.toFixed(0)}/month with Stripe`
          : `Donate $${amount.toFixed(0)} with Stripe`}
    </button>
  );
}

export default StripeDonateButton;
