import { FormEvent, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { advice, inquiryText, mailUrl, visit, whatsappUrl, type Inquiry } from "@/data/contact";
import { services } from "@/data/services";
import { trackContact } from "@/lib/contactEvents";

type Props = { service: string; automaticEmail: boolean };

export function ContactForm({ service, automaticEmail }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "draft">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel = submitter?.getAttribute("value") || (automaticEmail ? "automatic" : "whatsapp");
    const values = new FormData(form);
    const read = (key: string) => String(values.get(key) ?? "").trim();
    const data: Inquiry = {
      nombre: read("nombre"), zona: read("zona"), servicio: read("servicio"),
      email: read("email"), telefono: read("telefono"), mensaje: read("mensaje"),
    };

    if (channel !== "automatic") {
      const body = encodeURIComponent(inquiryText(data));
      setStatus("draft");
      if (channel === "whatsapp") {
        trackContact("whatsapp_click", "form", data.servicio);
        window.open(`${whatsappUrl}?text=${body}`, "_blank", "noopener,noreferrer");
      } else {
        trackContact("email_click", "form", data.servicio);
        location.href = `${mailUrl}?subject=${encodeURIComponent("Consulta web - " + data.servicio)}&body=${body}`;
      }
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error();
      trackContact("generate_lead", "form", data.servicio);
      form.reset();
      setStatus("sent");
    } catch {
      trackContact("contact_form_error", "form", data.servicio);
      setStatus("failed");
    }
  }

  return (
    <form method="post" action="/api/contact" onSubmit={submit} onChange={() => {
      if (status === "sent" || status === "draft") setStatus("idle");
    }} className="mt-6 min-w-0 space-y-4">
      <fieldset className="min-w-0 space-y-4" disabled={status === "sending"}>
        <div className="grid gap-4 sm:grid-cols-2">
          {([
            ["nombre", "Nombre y apellido", "text", "name", "Tu nombre", 100],
            ["telefono", "Teléfono", "tel", "tel", "11 1234-5678", 32],
            ["email", "Correo", "email", "email", "vos@correo.com", 150],
            ["zona", "Zona", "text", "address-level2", "Barrio o localidad", 100],
          ] as const).map(([name, label, type, autoComplete, placeholder, limit]) => (
            <label key={name} className="block min-w-0 text-sm font-semibold">
              {label}
              <input name={name} type={type} autoComplete={autoComplete} required
                maxLength={limit} placeholder={placeholder} pattern={type === "email" ? undefined : ".*\\S.*"}
                className="form-input mt-2 text-base font-normal" />
            </label>
          ))}
        </div>
        <label className="block min-w-0 text-sm font-semibold">
          Servicio de interés
          <select name="servicio" defaultValue={service} className="form-select mt-2 text-base font-normal">
            <option>{advice}</option>
            <option>{visit}</option>
            {services.map((item) => <option key={item.id}>{item.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Contanos sobre tu obra
          <textarea name="mensaje" rows={4} maxLength={700} required
            className="form-textarea mt-2 text-base font-normal"
            placeholder="¿Qué necesitás y en qué etapa está la obra?" />
        </label>
        {automaticEmail && (
          <button type="submit" value="automatic" className="btn btn-primary w-full">
            {status === "sending" ? "Enviando…" : "Enviar consulta"}
          </button>
        )}
        {status === "failed" && (
          <p role="alert" className="text-sm font-semibold text-red-700">
            No pudimos confirmar el envío. Conservamos lo que escribiste para que puedas reintentar o elegir otro medio.
          </p>
        )}
        {(!automaticEmail || status === "failed") && (
          <>
            <p className="text-sm text-brand-text-muted">
              Elegí dónde abrir tu consulta. Revisá el mensaje y tocá Enviar en la aplicación que elijas.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="submit" value="whatsapp" className="btn btn-energy">
                <MessageCircle size={18} /> WhatsApp
              </button>
              <button type="submit" value="mail" className="btn btn-outline">
                <Mail size={18} /> Correo
              </button>
            </div>
          </>
        )}
      </fieldset>
      <div role="status" className="text-sm font-semibold">
        {status === "sent" && "Recibimos tu consulta. Te contactaremos para coordinar la visita."}
        {status === "draft" && "Falta confirmar el envío en la aplicación. Si no se abrió, probá con la otra opción."}
      </div>
    </form>
  );
}
