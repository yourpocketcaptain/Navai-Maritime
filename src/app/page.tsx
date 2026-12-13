import type { Metadata } from "next";
import { services, email, base, provider, budgetLink } from "./services";
import Image from "next/image";
import {
  ArrowUpRight, CalendarDays, Mail,
  Workflow, PanelsTopLeft,
} from "lucide-react";
import styles from "./portfolio.module.css";
import { PortfolioHeader, PortfolioIntro } from "./PortfolioInteractions";
import { WorkProcess } from "./WorkProcess";

const title = "Desarrollo web y software a medida | NavAI Tech";
const description = "Desarrollo páginas web, aplicaciones y software a medida para empresas. Conoce mis proyectos y solicita un presupuesto a Arnau Frigola.";


export const metadata: Metadata = {
  title,
  description,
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
  twitter: { card: "summary_large_image", title, description },
};

const projects = [
  {
    key: "tesk",
    category: "Operaciones hoteleras",
    title: "Tesk",
    description: "Coordina las incidencias, los procedimientos y el trabajo diario de los equipos de un hotel desde un solo lugar.",
    href: "https://teskmanager.com/",
    action: "Conocer Tesk",
  },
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

const icons = [PanelsTopLeft, CalendarDays, Workflow];
const questions = [
  ["¿Cuánto cuesta desarrollar una web o una aplicación?", "El precio depende de las pantallas, los perfiles de usuario y las conexiones con otros sistemas. Una web que recibe consultas requiere menos trabajo que una plataforma con reservas y cobros. Te preparo una propuesta con el alcance, el precio y lo que podemos dejar para una segunda fase."],
  ["¿Cuánto tardaré en ver una primera versión?", "Antes de empezar acordamos una fecha para probar la parte más importante. Si se trata de una agenda, por ejemplo, primero comprobamos que puedas crear, cambiar y cancelar una reserva."],
  ["¿Puedes trabajar con las herramientas que ya utilizamos?", "Sí. Revisamos cómo accedes a los datos y qué conexiones admite cada herramienta. Si ya tienes un CRM, podemos empezar por enviarle las consultas de la web sin cambiar el resto del proceso."],
  ["¿Qué necesitas para preparar un presupuesto?", "Cuéntame qué vendes, quién usará la web o la aplicación y qué tarea te gustaría resolver primero. Si tienes una fecha límite o una web actual, inclúyelas en el correo."],
];
const graph = { "@context": "https://schema.org", "@graph": [
  provider,
  { "@type": "WebSite", name: provider.name, url: base + "/", inLanguage: "es", publisher: { "@id": provider["@id"] } },
  ...services.map(s => ({ "@type": "Service", name: s.title, url: base + "/" + s.slug + "/", provider: { "@id": provider["@id"] } })),
] };

function ProjectVisual({ kind }: { kind: string }) {
  const isCalendar = kind === "schedule";
  const isTesk = kind === "tesk";

  return (
    <div className={styles.visual} data-project={kind} aria-hidden={isTesk ? undefined : true}>
      <div className={styles.sample}>
        <div className={styles.sampleHeading}>
          <i /><i /><i />
          <span>{isTesk ? "Planning de habitaciones" : kind === "navai" ? "Planificación meteorológica" : isCalendar ? "Agenda de clases" : "Seguimiento comercial"}</span>
        </div>
        {isTesk ? (
          <Image className={styles.productScreenshot} src="/portfolio/tesk-planning.webp" width={1000} height={563}
            sizes="(max-width: 760px) 90vw, 560px" alt="Vista de Planning de Tesk con habitaciones agrupadas por zona" />
        ) : kind === "navai" ? (
          <div className={styles.map}>
            <Image src="/weather_routing_preview.png" fill sizes="(max-width: 760px) 90vw, 650px" alt="" />
          </div>
        ) : isCalendar ? (
          <div className={styles.calendarGrid}>
            {["Lun", "Mar", "Mié", "Jue", "Vie"].map((day, index) => (
              <div key={day}>
                <span>{day}</span>
                <b style={{ marginTop: [8, 24, 13, 30, 8][index] }}>{["Surf", "Wing", "Vela", "Kite", "Surf"][index]}</b>
                {index % 2 === 0 && <b>Clase</b>}
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.pipeline}>
            {["Consultas", "Propuestas", "Reservas"].map((step, index) => (
              <div key={step}><span>{step}</span><i>{["Tabla de surf", "Pack de vela", "Kayak doble"][index]}</i><i>{["Neopreno", "Paddle surf", "Aletas"][index]}</i></div>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <PortfolioHeader />

      <main id="contenido">
        <PortfolioIntro />
        <section className={styles.shell + " " + styles.section} id="servicios" aria-labelledby="servicios-titulo">
          <p className={styles.eyebrow}>Servicios</p>
          <h2 id="servicios-titulo">Qué puedo crear para ti</h2>
          <div className={styles.serviceGrid}>
            {services.map(({ slug, name, summary }, index) => {
              const Icon = icons[index];
              return <a key={slug} href={"/" + slug + "/"}>
                <Icon size={28} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{summary}</p>
                <span>Ver servicio <ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>;
            })}
          </div>
        </section>


        <section className={`${styles.shell} ${styles.section}`} id="proyectos" aria-labelledby="proyectos-titulo">
          <p className={styles.eyebrow}>Portfolio de software</p>
          <h2 id="proyectos-titulo">Mis proyectos</h2>
          <div className={styles.projects}>
            {projects.map((project) => (
              <article className={styles.card} data-nosnippet={project.key === "navai" ? "" : undefined} id={"proyecto-" + project.key} key={project.key}>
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

        <WorkProcess />

        <section className={styles.shell + " " + styles.section + " " + styles.faq} id="preguntas">
          <h2>Antes de empezar</h2>
          <div>{questions.map(([question, answer]) => <details key={question}>
            <summary>{question}</summary><p>{answer}</p>
          </details>)}</div>
        </section>

        <section className={styles.contact} id="contacto" aria-labelledby="contacto-titulo">
          <div className={styles.shell}>
            <h2 id="contacto-titulo">Hablemos de tu proyecto.</h2>
            <p>¿Qué haces hoy a mano que te gustaría simplificar? Escríbeme con un ejemplo y te propondré por dónde empezar.</p>
            <a className={styles.primary} href={budgetLink("un proyecto", "¿Qué te gustaría crear o mejorar?")}>
              Pedir presupuesto por correo <Mail size={18} aria-hidden="true" />
            </a>
            <a className={styles.email} href={`mailto:${email}`}>{email}</a>
          </div>
        </section>
      </main>

      <footer className={`${styles.shell} ${styles.footer}`}>
        <span>NavAI Tech · Arnau Frigola</span>
        <a href="#preguntas">Preguntas frecuentes</a>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </div>
  );
}
