import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Mail,
  Workflow, PanelsTopLeft,
} from "lucide-react";
import styles from "./portfolio.module.css";
import { PortfolioHeader, PortfolioPreview } from "./PortfolioInteractions";

const title = "NavAI Tech | Software a medida de Arnau Frigola";
const description = "Diseño y desarrollo aplicaciones web, herramientas internas y automatizaciones. Descubre mis proyectos o cuéntame qué necesita tu negocio.";
const email = "hello@navaitech.com";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["software a medida", "desarrollo web", "automatización", "Arnau Frigola"],
  authors: [{ name: "Arnau Frigola" }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "NavAI Tech",
    locale: "es_ES",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

const projects = [
  {
    key: "schedule",
    category: "Gestión de escuelas",
    title: "Schedule AI",
    description: "Organiza clases y reservas, asigna instructores y controla los pagos de tus alumnos desde un mismo sitio.",
    href: "https://schedulai.es/",
    action: "Conocer Schedule AI",
  },
  {
    key: "sales",
    category: "CRM a medida",
    title: "Frigola Watersports Sales Factory",
    description: "Una herramienta comercial para hacer seguimiento de clientes, consultar la disponibilidad de equipos y gestionar reservas.",
    href: `mailto:${email}?subject=Consulta%20sobre%20Sales%20Factory`,
    action: "Consultar por un CRM similar",
  },
  {
    key: "navai",
    category: "Aplicación marítima",
    title: "NavAI",
    description: "Herramientas de planificación y aprendizaje náutico, con un asistente marítimo y simuladores interactivos.",
    href: "https://apps.apple.com/es/app/navai-your-digital-first-mate/id6757674541",
    action: "Ver en App Store",
  },
];

const services = [
  { icon: PanelsTopLeft, title: "Aplicaciones web", description: "Crea un producto digital o dale a tus clientes un lugar donde reservar, consultar o gestionar sus servicios." },
  { icon: CalendarDays, title: "Herramientas de gestión", description: "Reúne tus reservas, clientes y tareas en un sistema adaptado a la forma de trabajar de tu equipo." },
  { icon: Workflow, title: "Automatizaciones", description: "Conecta las herramientas que ya usas y reduce el tiempo que dedicas a copiar datos o repetir tareas." },
];

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "navai") {
    return (
      <div className={`${styles.visual} ${styles.maritime}`}>
        <Image src="/weather_routing_preview.png" fill sizes="(max-width: 700px) 100vw, 380px" alt="Vista de planificación meteorológica de NavAI" />
      </div>
    );
  }

  return (
    <div className={`${styles.visual} ${kind === "schedule" ? styles.calendar : styles.sales}`} aria-hidden="true">
      <div className={styles.sample}>
        <div className={styles.sampleHeading}><i /><i /><i /><span>{kind === "schedule" ? "Calendario de clases" : "Seguimiento comercial"}</span></div>
        {kind === "schedule" ? (
          <div className={styles.calendarGrid}>
            {["Lun", "Mar", "Mié", "Jue", "Vie"].map((day, index) => (
              <div key={day}><span>{day}</span><b style={{ marginTop: [8, 24, 13, 30, 8][index] }}>{["Surf", "Wing", "Vela", "Kite", "Surf"][index]}</b>{index % 2 === 0 && <b>Clase</b>}</div>
            ))}
          </div>
        ) : (
          <div className={styles.pipeline}>
            {["Consultas", "Propuestas", "Reservas"].map((step) => (
              <div key={step}><span>{step}</span><i /><i /></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className={styles.site} id="inicio" lang="es">
      <a className={styles.skip} href="#contenido">Saltar al contenido</a>
      <PortfolioHeader />

      <main id="contenido">
        <section className={styles.hero} aria-labelledby="titular">
          <div className={styles.heroText}>
            <p className={styles.eyebrow}><span aria-hidden="true" />Arnau Frigola · Desarrollo de software</p>
            <h1 id="titular">Software a medida<br /><em>para tu negocio.</em></h1>
            <p className={styles.intro}>Creo aplicaciones y herramientas de gestión para simplificar el trabajo de tu equipo o convertir tu idea en un producto.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#contacto">Cuéntame tu proyecto <ArrowRight size={19} aria-hidden="true" /></a>
              <a className={styles.secondary} href="#proyectos">Ver mis proyectos <ArrowDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={styles.orbit} aria-hidden="true" />
          <div className={styles.orbitTwo} aria-hidden="true" />
          <PortfolioPreview projects={projects.map((project) => ({
            ...project,
            visual: <ProjectVisual kind={project.key} />,
          }))} />
        </section>
        <div className={styles.strip}>
          <ul className={styles.shell}>
            {services.map(({ icon: Icon, title }) => <li key={title}><Icon size={19} aria-hidden="true" />{title}</li>)}
          </ul>
        </div>

        <section className={`${styles.shell} ${styles.section}`} id="proyectos" aria-labelledby="proyectos-titulo">
          <h2 id="proyectos-titulo">Mis proyectos</h2>
          <div className={styles.projects}>
            {projects.map((project) => (
              <article className={styles.card} id={"proyecto-" + project.key} key={project.key}>
                <ProjectVisual kind={project.key} />
                <div className={styles.cardCopy}>
                  <p className={styles.eyebrow}>{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href={project.href}>{project.action} <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section} ${styles.services}`} id="servicios" aria-labelledby="servicios-titulo">
          <h2 id="servicios-titulo">Qué puedo crear para ti</h2>
          <div className={styles.serviceGrid}>
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.contact} id="contacto" aria-labelledby="contacto-titulo">
          <div className={styles.shell}>
            <h2 id="contacto-titulo">Hablemos de tu proyecto.</h2>
            <p>Cuéntame qué quieres construir o qué tarea quieres simplificar. Podemos hablar de una solución a medida o de cómo adaptar uno de mis productos a tu negocio.</p>
            <a className={styles.primary} href={`mailto:${email}?subject=Solicitud%20de%20presupuesto%20%E2%80%94%20NavAI%20Tech`}>
              Solicitar presupuesto <Mail size={18} aria-hidden="true" />
            </a>
            <a className={styles.email} href={`mailto:${email}`}>{email}</a>
          </div>
        </section>
      </main>

      <footer className={`${styles.shell} ${styles.footer}`}>
        <span>NavAI Tech · Arnau Frigola</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </div>
  );
}
