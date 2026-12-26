declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const trackEvent = {
  addToCart(serviceName: string, priceUsd: number | null) {
    if (typeof window === "undefined") return;
    const value = priceUsd ?? 0;
    window.gtag?.("event", "add_to_cart", {
      currency: "USD",
      value,
      items: [{ item_name: serviceName, price: value, quantity: 1 }],
    });
    window.fbq?.("track", "AddToCart", {
      content_name: serviceName,
      currency: "USD",
      value,
    });
  },

  beginCheckout(itemCount: number, valueUsd: number) {
    if (typeof window === "undefined") return;
    window.gtag?.("event", "begin_checkout", {
      currency: "USD",
      value: valueUsd,
      item_count: itemCount,
    });
    window.fbq?.("track", "InitiateCheckout", {
      num_items: itemCount,
      currency: "USD",
      value: valueUsd,
    });
  },

  generateLead(source: string) {
    if (typeof window === "undefined") return;
    window.gtag?.("event", "generate_lead", {
      event_category: "lead",
      event_label: source,
    });
    window.fbq?.("track", "Lead", {
      content_name: source,
    });
  },

  contactWhatsApp() {
    if (typeof window === "undefined") return;
    window.gtag?.("event", "contact", {
      method: "WhatsApp",
    });
    window.fbq?.("track", "Contact", {
      content_name: "Floating WhatsApp",
    });
  },
};

