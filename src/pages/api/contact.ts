import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import { advice, contactEmail, inquiryText, visit, type Inquiry } from "@/data/contact";
import { services } from "@/data/services";

const serviceNames = new Set([advice, visit, ...services.map((s) => s.title)]);
const limits = { nombre: 100, zona: 100, telefono: 32, email: 150, servicio: 100, mensaje: 700 };

function validInquiry(data: Partial<Inquiry>): data is Inquiry {
  return Object.entries(limits).every(([name, limit]) => {
    const value = data[name as keyof Inquiry];
    return typeof value === "string" && value.trim().length > 0 && value.length <= limit;
  }) && serviceNames.has(data.servicio!)
    && /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(data.email!);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  if (!req.headers["content-type"]?.startsWith("application/json") || !validInquiry(req.body ?? {})) {
    return res.status(400).json({ error: "Revisá los datos de la consulta." });
  }
  const password = process.env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!password) {
    return res.status(503).json({ error: "Elegí WhatsApp o correo para completar el envío." });
  }

  const data: Inquiry = req.body;
  const mail = nodemailer.createTransport({
    service: "gmail",
    auth: { user: contactEmail, pass: password },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  try {
    const result = await mail.sendMail({
      from: { name: "SUR Ingeniería", address: contactEmail },
      to: contactEmail,
      replyTo: { name: "", address: data.email },
      subject: `Consulta web - ${data.servicio}`,
      text: inquiryText(data),
    });
    if (!result.accepted.length) throw new Error();
    return res.status(200).json({ ok: true });
  } catch {
    console.error("No se confirmó la entrega al servidor de correo de SUR.");
    return res.status(502).json({ error: "No se pudo confirmar el envío." });
  }
}
