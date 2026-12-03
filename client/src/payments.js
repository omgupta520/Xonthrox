// Shared Razorpay checkout flow used by course enrollment and the custom /pay page.

const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

// Custom-payment limits in INR — must match server/routes/payments.js.
export const MIN_AMOUNT = 100;
export const MAX_AMOUNT = 500000;

export const formatINR = (n) => "₹" + Number(n).toLocaleString("en-IN");

// Load Razorpay's checkout script once, only when someone starts paying.
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = CHECKOUT_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/**
 * Create an order on our server, open Razorpay Checkout, then verify the payment.
 * Resolves with the payment ID, or `null` if the buyer closed the checkout.
 * Rejects with an Error whose message is safe to show to the buyer.
 *
 * @param {object} orderBody  sent to POST /api/payments/order
 * @param {{name:string,email:string,phone?:string}} buyer  prefills the checkout
 */
export async function startPayment(orderBody, buyer) {
  const ok = await loadCheckout();
  if (!ok) throw new Error("Could not load the payment window. Check your connection.");

  // 1. Our server creates the order and decides the final amount.
  const res = await fetch("/api/payments/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...orderBody, ...buyer }),
  });
  const order = await res.json().catch(() => ({}));
  if (!res.ok || !order.orderId) {
    throw new Error(order.error || "Online payments are not available right now. Please contact us.");
  }

  // 2. Razorpay Checkout: UPI, cards (incl. international), netbanking, wallets.
  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: "Xonthrox",
      description: order.description,
      image: window.location.origin + "/logo.png",
      prefill: { name: buyer.name, email: buyer.email, contact: buyer.phone },
      theme: { color: "#8b5cf6" },
      handler: async (resp) => {
        // 3. Our server verifies the payment signature.
        try {
          const v = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(resp),
          });
          const data = await v.json().catch(() => ({}));
          if (!v.ok) throw new Error(data.error);
          resolve(data.paymentId);
        } catch (err) {
          reject(
            new Error(
              (err.message || "We couldn't confirm your payment.") +
                ` If money was deducted, contact us with payment ID ${resp.razorpay_payment_id}.`
            )
          );
        }
      },
      modal: { ondismiss: () => resolve(null) },
    });
    rzp.on("payment.failed", (resp) =>
      reject(new Error(resp.error?.description || "Payment failed. Please try again."))
    );
    rzp.open();
  });
}
