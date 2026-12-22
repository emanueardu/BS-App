import { services } from "@/data/services";
import { visit } from "@/data/contact";

type ContactEvent = "whatsapp_click" | "email_click" | "generate_lead" | "contact_form_error";

export function rememberAdsVisit() {
  try {
    const query = new URLSearchParams(location.search);
    if (["gclid", "gbraid", "wbraid"].some((key) => query.has(key))
      || (query.get("utm_source") === "google" && query.get("utm_medium") === "cpc")) {
      sessionStorage.setItem("sur_google_ads", "1");
    }
    return sessionStorage.getItem("sur_google_ads") === "1";
  } catch {
    return false;
  }
}

export function trackContact(event: ContactEvent, placement: string, service?: string) {
  // Only send known service identifiers. Never send the visitor's form values.
  try {
    const tag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    tag?.("event", event, {
      send_to: "G-BCP6FKVREY",
      contact_placement: placement,
      contact_page: location.pathname,
      service_id: services.find((s) => s.title === service)?.slug
        ?? (service === visit ? "relevamiento" : "general"),
      google_ads_visit: rememberAdsVisit() ? "yes" : "unknown",
    });
  } catch {
    // Contact actions must still work if storage or analytics are blocked.
  }
}
