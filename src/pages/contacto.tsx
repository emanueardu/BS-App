import { VideoHero } from "@/components/VideoHero";
import { advice, contactEmail, getService, mailUrl, whatsappNumber, whatsappFor } from "@/data/contact";
import { trackContact } from "@/lib/contactEvents";
import { ContactForm } from "@/components/ContactForm";
import { useRouter } from "next/router";
import { Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import Head from "next/head";

export function getStaticProps() {
  return { props: { automaticEmail: Boolean(process.env.CONTACT_GMAIL_APP_PASSWORD?.trim()) } };
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: typeof Globe;
  label: string;
  value: string;
}) {
  const Icon = icon;
  return (
    <div className="flex items-center gap-4">
      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-copper/12 text-brand-copper">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p className="eyebrow text-[11px]">{label}</p>
        <p className="mt-1 font-display text-base font-semibold text-brand-text">{value}</p>
      </div>
    </div>
  );
}

export default function Contacto({ automaticEmail }: { automaticEmail: boolean }) {
  const { query } = useRouter();
  const service = getService(query.servicio);
  const whatsapp = whatsappFor(service?.title);

  return (
    <>
      <Head>
        <title>Contacto | SUR INGENIERIA</title>
      </Head>

      <VideoHero
        eyebrow="Contacto"
        title="Hablemos de tu proyecto."
        description="Contanos qué necesitás y coordinamos una visita técnica sin cargo en el AMBA."
        videoSrc="/hero-video.mp4"
        actions={[
          {
            href: whatsapp,
            onClick: () => trackContact("whatsapp_click", "hero", service?.title),
            label: `WhatsApp · ${whatsappNumber}`,
            variant: "energy",
            icon: <MessageCircle className="h-4 w-4" />,
          },
          {
            href: mailUrl,
            onClick: () => trackContact("email_click", "hero", service?.title),
            label: "Escribir un mail",
            variant: "ghost-dark",
            icon: <Mail className="h-4 w-4" />,
          },
        ]}
        className="min-h-[62svh]"
      />

      <div className="grid gap-7 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div id="lead-form" className="surface-card min-w-0 scroll-mt-44 p-5 sm:p-8">
          <h2 className="text-3xl font-semibold">Pedí tu relevamiento</h2>
          <p className="mt-2 text-sm leading-6 text-brand-text-muted">
            Contanos en qué etapa está tu obra para coordinar la visita.
          </p>
          <ContactForm key={service?.slug} service={service?.title ?? advice} automaticEmail={automaticEmail} />
        </div>

        <div className="min-w-0 space-y-4">
          <div className="surface-card p-5 sm:p-6">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="block rounded-xl hover:underline"
              onClick={() => trackContact("whatsapp_click", "contact_card", service?.title)}>
              <InfoRow icon={MessageCircle} label="WhatsApp" value={whatsappNumber} />
            </a>
            <div className="my-5 h-px bg-brand-border" />
            <a href={mailUrl} className="block rounded-xl hover:underline"
              onClick={() => trackContact("email_click", "contact_card", service?.title)}>
              <InfoRow icon={Mail} label="Correo" value={contactEmail} />
            </a>
            <div className="my-5 h-px bg-brand-border" />
            <InfoRow icon={Globe} label="Web" value="suringenieriasrl.com" />
          </div>

          <div className="surface-card p-6">
            <p className="eyebrow text-[11px]">Horarios</p>
            <div className="mt-4 space-y-3 text-sm text-brand-text">
              <div className="flex items-center justify-between">
                <span>Lunes a viernes</span>
                <span className="font-display font-semibold">8:00 - 18:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Sábados</span>
                <span className="font-display font-semibold">9:00 - 13:00</span>
              </div>
              <div className="status-pill status-pill-on mt-3">
                <span className="h-2 w-2 rounded-full bg-brand-energy shadow-glow-energy" />
                Recibimos consultas las 24 horas
              </div>
            </div>
          </div>

          <div className="surface-card overflow-hidden p-0">
            <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-navy via-brand-blue to-brand-blue-mid">
              <MapPin className="h-9 w-9 text-[#9deaf2]" />
            </div>
            <div className="p-5">
              <p className="font-display text-lg font-semibold text-brand-text">
                Zona de cobertura
              </p>
              <p className="mt-2 text-sm leading-6 text-brand-text-muted">
                AMBA y alrededores. Consultanos por obras fuera del área.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
