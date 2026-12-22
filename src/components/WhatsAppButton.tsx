import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { MessageCircle } from "lucide-react";
import { getService, whatsappFor, whatsappNumber } from "@/data/contact";
import { trackContact } from "@/lib/contactEvents";

export function WhatsAppButton() {
  const { query, pathname } = useRouter();
  const service = getService(pathname === "/servicios/[slug]" ? query.slug : query.servicio);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      // Avoid covering the main action, the form or the footer with a second button.
      const inView = [...document.querySelectorAll(".hero-glass a[href*='wa.me'], #lead-form, footer, header [aria-expanded='true']")]
        .some((element) => {
          const box = element.getBoundingClientRect();
          return box.top < innerHeight && box.bottom > 0;
        });
      setVisible(!inView);
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["aria-expanded"] });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (!visible) return null;
  return (
    <a
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 flex items-center gap-2 rounded-full border-2 border-white bg-brand-energy p-3 text-sm font-bold text-brand-navy shadow-xl hover:bg-brand-energy-soft sm:px-5"
      href={whatsappFor(service?.title)}
      aria-label={`WhatsApp ${whatsappNumber}`}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackContact("whatsapp_click", "floating", service?.title)}
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
