import { services } from "./services";

export const whatsappNumber = "11 6582-2288";
export const whatsappUrl = `https://wa.me/549${whatsappNumber.replace(/\D/g, "")}`;
export const contactEmail = "sur.ingenieria.2022@gmail.com";
export const mailUrl = `mailto:${contactEmail}`;
export const advice = "Necesito asesoramiento";
export const visit = "Relevamiento técnico";

export function contactLink(slug: string) {
  return `/contacto?servicio=${encodeURIComponent(slug)}`;
}

export function getService(slug: string | string[] | undefined) {
  return services.find((service) => service.slug === slug);
}

export function whatsappFor(service?: string) {
  return service
    ? `${whatsappUrl}?text=${encodeURIComponent("Hola, quisiera consultar por " + service + ".")}`
    : whatsappUrl;
}

export type Inquiry = {
  nombre: string;
  telefono: string;
  zona: string;
  email: string;
  servicio: string;
  mensaje: string;
};

export function inquiryText(data: Inquiry) {
  return [
    "Consulta para SUR Ingeniería",
    "Servicio: " + data.servicio,
    "Nombre: " + data.nombre,
    "Zona: " + data.zona,
    "Teléfono: " + data.telefono,
    "Correo: " + data.email,
    "",
    data.mensaje,
  ].join("\r\n");
}
