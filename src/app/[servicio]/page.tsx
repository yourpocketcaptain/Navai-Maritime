import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Braces, Mail } from "lucide-react";
import { base, budgetLink, email, provider, services } from "../services";
import styles from "../portfolio.module.css";

type Props = { params: Promise<{ servicio: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ servicio: slug }));
}

async function current({ params }: Props) {
  const { servicio } = await params;
  return services.find(s => s.slug === servicio) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await current(props);
  const images = [{ url: base + "/opengraph-image", width: 1200, height: 630, alt: "NavAI Tech · Desarrollo web y software a medida" }];
  const title = s.title + " | NavAI Tech";
  const url = base + "/" + s.slug + "/";
  return {
    title, description: s.intro, alternates: { canonical: url },
    openGraph: { title, images, description: s.intro, url, locale: "es_ES", siteName: "NavAI Tech", type: "website" },
    twitter: { images, card: "summary_large_image", title, description: s.intro },
  };
}

export default async function ServicePage(props: Props) {
  const s = await current(props);
  const schema = {
    "@context": "https://schema.org", "@type": "Service", name: s.title,
    description: s.intro, provider, url: base + "/" + s.slug + "/",
  };
  return <div className={styles.site}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href="/"><Braces aria-hidden="true" />NavAI Tech</Link>
        <a href="#contacto" className={styles.navContact}>Presupuesto <ArrowUpRight size={16} /></a>
      </div>
    </header>
    <main>
      <section className={styles.detail}>
        <div className={styles.shell}>
          <Link className={styles.eyebrow} href="/#servicios">← Servicios</Link>
          <h1>{s.title}</h1>
          <p>{s.intro}</p>
          <a className={styles.primary} href="#contacto">Pedir presupuesto <ArrowUpRight size={18} /></a>
        </div>
      </section>
      <section className={styles.about}>
        <div className={styles.shell}>
          <span className={styles.eyebrow}>Ejemplo práctico</span>
          <div className={styles.aboutInner}>
            <h2>{s.example}</h2>
            <div><p>{s.story}</p><a className={styles.textLink} href={"/#proyecto-" + s.project}>Ver {s.reference} ↗</a>
            <small className="block mt-2">{s.related}</small></div>
          </div>
        </div>
      </section>
      <section className={styles.shell + " " + styles.section}>
        <h2>Qué incluye el proyecto</h2>
        <div className={styles.serviceGrid}>
          {s.steps.map(([title, detail], i) => <div key={title}>
            <span className={styles.eyebrow}>0{i + 1}</span><h3>{title}</h3><p>{detail}</p>
          </div>)}
        </div>
        <div className={styles.answer}><h3>{s.question}</h3><p>{s.answer}</p></div>
      </section>
      <section className={styles.contact} id="contacto"><div className={styles.shell}>
        <h2>Cuéntame tu caso.</h2><p>{s.prompt}</p>
        <a className={styles.primary} href={budgetLink(s.name.toLowerCase(), s.prompt)}>Abrir mi correo <Mail size={18}/></a>
        <a className={styles.email} href={"mailto:" + email}>{email}</a>
      </div></section>
    </main>
    <footer className={styles.shell + " " + styles.footer}>
      <Link href="/">← NavAI Tech</Link>
      {services.filter(item => item !== s).map(item => <a key={item.slug} href={"/" + item.slug + "/"}>{item.name}</a>)}
    </footer>
  </div>;
}
