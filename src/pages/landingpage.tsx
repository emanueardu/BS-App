import { VideoHero } from "@/components/VideoHero";
import { ContactForm } from "@/components/ContactForm";
import { trackContact } from "@/lib/contactEvents";
import { contactEmail, mailUrl, visit, whatsappNumber, whatsappUrl } from "@/data/contact";
import { services } from "@/data/services";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Check,
  ClipboardList,
  FileText,
  Gauge,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

export function getStaticProps() {
  return { props: { automaticEmail: Boolean(process.env.CONTACT_GMAIL_APP_PASSWORD?.trim()) } };
}

const serviceFocus = [
  "Instalaciones electricas residenciales",
  "Preparacion domotica para obra nueva o reforma",
  "Domotica integral, clima y accesos",
  "Seguridad electronica y documentacion tecnica",
];

const processSteps = [
  {
    title: "Visita y relevamiento",
    description:
      "Analizamos la vivienda, la etapa de obra, prioridades y condicionantes tecnicos antes de proponer una solucion.",
    icon: MapPin,
  },
  {
    title: "Alcance definido",
    description:
      "Recibís una propuesta clara con criterios tecnicos, incluye/excluye, materiales y forma de ejecucion.",
    icon: ClipboardList,
  },
  {
    title: "Obra bien resuelta",
    description:
      "Si avanzas con nosotros, ejecutamos con orden, documentacion y seguimiento real desde el portal.",
    icon: Wrench,
  },
];

function HeroAside() {
  return (
    <div className="overflow-hidden rounded-[inherit]">
      <div className="border-b border-white/10 bg-white/10 px-6 py-4">
        <p className="eyebrow text-brand-sand">Qué recibís</p>
        <p className="mt-1 font-display text-lg font-semibold text-brand-text-on-dark">
          Diagnóstico inicial y propuesta clara
        </p>
      </div>
      <div className="space-y-3 px-6 py-6">
        {[
          "Evaluacion tecnica segun etapa de obra",
          "Definicion de prioridades y riesgos",
          "Propuesta con alcance e incluye/excluye",
          "Orientacion sobre instalacion, domotica o seguridad",
        ].map((item) => (
          <div
            key={item}
            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-brand-text-on-dark/86"
          >
            <Check className="mt-0.5 h-4 w-4 text-brand-energy" />
            <span>{item}</span>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <p className="text-xs text-brand-text-on-dark/70">Respuesta</p>
            <p className="mt-1 text-base font-semibold text-brand-text-on-dark">
              24 horas
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <p className="text-xs text-brand-text-on-dark/70">Cobertura</p>
            <p className="mt-1 text-base font-semibold text-brand-text-on-dark">
              AMBA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage({ automaticEmail }: { automaticEmail: boolean }) {
  const popularServices = services.slice(0, 4);

  const scrollToForm = () => {
    if (typeof document === "undefined") return;
    document.getElementById("lead-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <Head>
        <title>Visita técnica en el AMBA | SUR Ingeniería</title>
        <meta
          name="description"
          content="Solicita un relevamiento tecnico con SUR INGENIERIA para evaluar instalaciones electricas, domotica, seguridad y alcance de obra residencial."
        />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://www.suringenieriasrl.com/landingpage" />
      </Head>

      <header className="bg-brand-navy text-brand-text-on-dark">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Image src="/brand/logo.png" width={44} height={44} priority alt=""
              className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-1 sm:h-12 sm:w-12" />
            <span className="font-display text-base font-bold tracking-wider sm:text-xl">
              SUR INGENIERÍA
            </span>
          </Link>
          <Link href="/" className="flex shrink-0 items-center gap-1 py-2 text-sm font-semibold">
            Ver sitio <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <VideoHero
        eyebrow="Visita técnica sin cargo · AMBA"
        title="Planificá la instalación de tu casa."
        description="Evaluamos tu obra y te proponemos cómo resolver la electricidad, la domótica y la seguridad, con materiales y alcance definidos."
        videoSrc="/hero-video.mp4"
        actions={[
          {
            href: whatsappUrl,
            label: `WhatsApp · ${whatsappNumber}`,
            variant: "energy",
            icon: <MessageCircle size={18} />,
            onClick: () => trackContact("whatsapp_click", "hero"),
          },
          {
            href: "#lead-form",
            label: "Pedir relevamiento",
            icon: <ArrowRight size={18} />,
            variant: "ghost-dark",
          },
        ]}
        panelAside={<HeroAside />}
        className="min-h-[72svh]"
        flushToTop
      />

      <div className="mx-auto w-full max-w-6xl space-y-14 px-6 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Menos improvisación",
              description:
                "Definimos criterios tecnicos y prioridades antes de tocar la obra.",
              icon: ShieldCheck,
            },
            {
              title: "Más claridad comercial",
              description:
                "Recibís una propuesta con alcance, materiales, incluye/excluye y forma de trabajo.",
              icon: FileText,
            },
            {
              title: "Base para crecer",
              description:
                "Pensamos la instalacion para el uso actual y para futuras ampliaciones.",
              icon: Gauge,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="surface-card p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-copper/12 text-brand-copper">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-brand-text">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-brand-text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </section>

        <section className="section-shell px-5 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="eyebrow">Cuándo conviene pedirlo</p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-text sm:text-4xl">
                Si tu obra todavía no está bien definida, este es el paso correcto.
              </h2>
              <p className="mt-4 text-base leading-7 text-brand-text-muted">
                El relevamiento sirve para ordenar decisiones antes de ejecutar:
                instalacion electrica, preparacion domotica, seguridad, clima y
                documentacion tecnica.
              </p>
              <div className="mt-6 grid gap-3">
                {[
                  "Obra nueva o remodelacion donde todavia faltan definiciones tecnicas.",
                  "Vivienda terminada que necesita actualizar tablero, circuitos, clima o automatizacion.",
                  "Cliente que quiere domotica util, sin gadgets sueltos ni rehacer obra despues.",
                  "Arquitectos o estudios que necesitan una empresa tecnica, prolija y previsible.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-brand-bg px-4 py-4 text-sm text-brand-text"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 text-brand-energy" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-brand-navy px-6 py-6 text-brand-text-on-dark shadow-e4">
              <p className="eyebrow eyebrow-dark">Incluye</p>
              <div className="mt-5 space-y-4">
                {[
                  "Analisis inicial segun etapa de obra y objetivos del proyecto.",
                  "Deteccion de riesgos, faltantes o decisiones que conviene resolver antes.",
                  "Recomendacion tecnica para electricidad, domotica o seguridad.",
                  "Propuesta posterior con alcance claro, materiales y forma de trabajo.",
                ].map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-brand-text-on-dark/84">
                    <Check className="mt-1 h-4 w-4 text-brand-energy" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/6 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.08em] text-brand-sand">
                  Resultado esperado
                </p>
                <p className="mt-2 text-base font-semibold">
                  Menos dudas, menos retrabajo y una base tecnica real para avanzar bien.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="max-w-3xl">
            <p className="eyebrow">Proceso</p>
            <h2 className="mt-2 text-3xl font-semibold text-brand-text sm:text-4xl">
              Cómo trabajamos desde la primera visita.
            </h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {processSteps.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="surface-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-brand-copper">
                      0{index + 1}
                    </span>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-copper/12 text-brand-copper">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-brand-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-shell px-5 py-8 sm:px-8 sm:py-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">Servicios que solemos detectar</p>
              <h2 className="mt-2 text-3xl font-semibold text-brand-text sm:text-4xl">
                El relevamiento ordena la obra y define que hace falta primero.
              </h2>
            </div>
            <Link href="/" className="btn btn-outline">
              Ver el sitio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {popularServices.map((service, index) => (
              <article key={service.id} className="surface-card p-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-copper/12 text-brand-copper">
                  {index === 0 ? (
                    <Zap className="h-5 w-5" />
                  ) : index === 1 ? (
                    <Sparkles className="h-5 w-5" />
                  ) : index === 2 ? (
                    <CalendarClock className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-brand-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-text-muted">
                  {service.subtitle}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {serviceFocus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-brand-border bg-white px-3 py-1.5 text-sm font-medium text-brand-text"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section
          id="lead-form"
          className="grid scroll-mt-28 gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"
        >
          <div className="section-shell min-w-0 px-5 py-7 sm:px-8 sm:py-9">
            <p className="eyebrow">Solicitar visita</p>
            <h2 className="mt-2 text-3xl font-semibold">Pedí tu relevamiento técnico</h2>
            <p className="mt-3 text-sm leading-6 text-brand-text-muted">
              Contanos en qué etapa está tu obra y qué querés resolver.
            </p>
            <ContactForm service={visit} automaticEmail={automaticEmail} />
          </div>

          <div className="min-w-0 space-y-4">
            <div className="section-shell-dark px-6 py-6">
              <p className="eyebrow eyebrow-dark">Por qué SUR Ingeniería</p>
              <div className="mt-5 space-y-4">
                {[
                  "Empresa tecnica, prolija y previsible.",
                  "No improvisamos ni empujamos soluciones sin criterio.",
                  "Proyecto, ejecucion y respaldo por un solo equipo.",
                  "Seguimiento digital, documentacion y base para crecer.",
                ].map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-brand-text-on-dark/84">
                    <Check className="mt-1 h-4 w-4 text-brand-energy" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-shell px-6 py-6">
              <p className="eyebrow">Contacto directo</p>
              <div className="mt-4 space-y-3 text-sm text-brand-text">
                <a
                  href={whatsappUrl}
                  target="_blank" rel="noreferrer"
                  onClick={() => trackContact("whatsapp_click", "contact_card")}
                  className="flex items-center gap-3 rounded-2xl bg-brand-bg px-4 py-3 transition hover:bg-brand-bg-alt"
                >
                  <MessageCircle className="h-5 w-5 text-brand-copper" />
                  <span>WhatsApp: {whatsappNumber}</span>
                </a>
                <a
                  href={mailUrl}
                  onClick={() => trackContact("email_click", "contact_card")}
                  className="flex items-center gap-3 rounded-2xl bg-brand-bg px-4 py-3 transition hover:bg-brand-bg-alt"
                >
                  <FileText className="h-5 w-5 text-brand-copper" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{contactEmail}</span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl bg-brand-bg px-4 py-3">
                  <CalendarClock className="h-5 w-5 text-brand-copper" />
                  <span>Respuesta comercial dentro de las 24 horas</span>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-brand-copper via-brand-copper-soft to-brand-energy px-6 py-6 shadow-glow-electric">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#063a42]">
                Visita técnica
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#04262b]">
                Coordiná una visita para tu obra.
              </h3>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button onClick={scrollToForm} className="btn btn-navy">
                  Ir al formulario
                </button>
                <Link href="/" className="btn btn-outline border-brand-navy/20 bg-white/72">
                  Entrar al sitio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
