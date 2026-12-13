"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./portfolio.module.css";

export function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className={styles.header} data-open={menuOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.headerInner}>
        <a className={styles.brand} href="#inicio" onClick={() => setMenuOpen(false)}>
          <Braces size={21} aria-hidden="true" />NavAI Tech
        </a>
        <button ref={toggle} type="button" className={styles.menu} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen} aria-controls="portfolio-nav" onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="portfolio-nav" aria-label="Navegación principal" onClick={() => setMenuOpen(false)}>
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#proceso">Proceso</a>
          <a className={styles.navContact} href="#contacto">Contacto <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

const glyphs = [
  ["npm run build", 7, 45, 17, -7, 0],
  [".tsx", 18, 49, 13, -7, 3],
  ["⌘K", 26, 73, 13, -9, 6],
  ["avg()", 32, 83, 13, 6, 2],
  ["GROUP BY", 37, 94, 12, 4, 4],
  ["200 OK", 82, 36, 12, -6, 8],
  ["auto layout", 94, 45, 16, -3, 5],
  ["+12%", 78, 51, 15, 5, 1],
  ["SELECT *", 85, 67, 13, 6, 7],
  ["{ }", 75, 92, 18, 3, 2],
  ["git push", 66, 94, 13, -5, 5],
  ["p95", 13, 86, 13, 6, 4],
  ["< />", 8, 63, 16, -10, 7],
  ["API", 91, 77, 12, 8, 2],
  ["∆", 68, 61, 14, -4, 5],
] as const;

function FloatingGlyphs() {
  return (
    <div className={styles.glyphs} aria-hidden="true">
      {glyphs.map(([label, x, y, size, angle, phase], index) => (
        <span key={label} style={{
          "--x": `${x}cqw`, "--y": `${y}cqh`, "--size": `${size}px`, "--angle": `${angle}deg`,
          "--delay": `${-phase * .75 - (index % 3) * .26}s`, "--duration": `${9.5 + phase * .35}s`,
          "--blur": `${size >= 16 ? 1.65 : .45}px`,
        } as CSSProperties}>{label}</span>
      ))}
    </div>
  );
}

const portraitPath = "/portfolio/arnau-retrato.webp";
const portraitSize = 1254;

const segment = (progress: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (progress - start) / (end - start)));

const easeInOut = (value: number) =>
  value < .5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;

function renderPortrait(scene: HTMLElement, progress: number) {
  // The takeoff and fade intervals use the reference's normalized scroll timeline.
  const hat = easeInOut(segment(progress, .03, .4));
  const squash = Math.sin(Math.PI * segment(progress, 0, .06)) * .025;
  const glasses = easeInOut(segment(progress, .12, .44));
  const head = easeInOut(segment(progress, .5, .8));
  const greeting = segment(progress, .005, .06);
  const title = segment(progress, .02, .16);
  const glyphFade = 1 - segment(progress, 0, .05);
  const caption = segment(progress, .4, .48) * (1 - segment(progress, .54, .6));

  const values = {
    "--hat-transform": `translate(${5 * hat}%, ${-62 * hat}%) rotate(${-11 * hat}deg) scale(${1 + .05 * hat + .6 * squash}, ${1 + .05 * hat - squash})`,
    "--hat-opacity": 1 - segment(progress, .32, .42),
    "--glasses-transform": `translate(${-2 * glasses}%, ${-78 * glasses}%) rotate(${9 * glasses}deg) scale(${1 + .14 * glasses})`,
    "--glasses-opacity": 1 - segment(progress, .36, .44),
    "--lens-opacity": segment(glasses, .015, .35),
    "--head-transform": `translateY(${-26 * head}%) scale(${1 - .08 * head})`,
    "--head-opacity": 1 - segment(progress, .55, .74),
    "--head-blur": `${6 * segment(progress, .56, .76)}px`,
    "--greeting-transform": `translateY(${-24 * greeting}px)`,
    "--greeting-opacity": 1 - greeting,
    "--title-transform": `translateY(${-40 * title}px)`,
    "--title-opacity": 1 - title,
    "--glyph-opacity": glyphFade ** 2 * (3 - 2 * glyphFade),
    "--glyph-travel": `${-18 * progress}svh`,
    "--title-blur": `${8 * title}px`,
    "--caption-opacity": caption,
    "--caption-transform": `translateY(${30 * (1 - segment(progress, .42, .52))}px)`,
    "--original-opacity": 1 - segment(progress, .003, .035),
  };

  for (const [property, value] of Object.entries(values)) {
    scene.style.setProperty(property, String(value));
  }
}

export function PortfolioIntro() {
  const scene = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLElement>(null);
  const actions = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = scene.current;
    const sticky = pin.current;
    const links = actions.current;
    const figure = portrait.current;
    if (!section || !sticky || !links || !figure) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let progress = 0;
    let last = -1;
    let frame = 0;

    function update() {
      frame = 0;
      if (!section || !sticky || !links || motionPreference.matches) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom <= 0 && last === 1) return;
      const distance = Math.max(1, bounds.height - sticky.offsetHeight);
      const top = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const target = segment(top - bounds.top, 0, distance);
      progress += (target - progress) * .2;
      if (Math.abs(target - progress) < .0005) progress = target;
      if (progress === last) return;
      last = progress;
      renderPortrait(section, progress);
      links.inert = progress >= .16;
      if (progress !== target) frame = requestAnimationFrame(update);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function setMotionPreference() {
      if (!section || !links) return;
      section.dataset.animated = String(!motionPreference.matches);
      last = -1;
      links.inert = false;
      if (!motionPreference.matches) schedule();
    }

    function placeGlyphOrigin() {
      if (!sticky || !figure) return;
      const frame = sticky.getBoundingClientRect();
      const bounds = figure.getBoundingClientRect();
      // The face is slightly left of center in the original portrait.
      sticky.style.setProperty("--glyph-origin-x", `${bounds.left - frame.left + bounds.width * .447}px`);
      sticky.style.setProperty("--glyph-origin-y", `${bounds.top - frame.top + bounds.height * .48}px`);
    }

    placeGlyphOrigin();
    const layout = new ResizeObserver(placeGlyphOrigin);
    layout.observe(sticky);
    layout.observe(figure);
    setMotionPreference();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", setMotionPreference);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", setMotionPreference);
      cancelAnimationFrame(frame);
      layout.disconnect();
    };
  }, []);

  return (
    <>
      <section ref={scene} className={styles.hero} aria-labelledby="titular">
        <div className={styles.heroSticky} ref={pin}>
          <FloatingGlyphs />
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroText}>
              <h1 id="titular">Desarrollo web <em>y software a medida.</em></h1>
              <p className={styles.intro}>Creo webs para captar clientes y aplicaciones para organizar tu negocio.</p>
              <div className={styles.actions} ref={actions}>
                <a className={styles.primary} href="#contacto">Pedir presupuesto <ArrowRight size={18} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#proyectos">Ver proyectos <ArrowDown size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <p className={styles.sceneCaption} aria-hidden="true">De tu idea<br /><em>a la primera versión.</em></p>

            <figure className={styles.portrait} ref={portrait}>
              <figcaption className={styles.portraitNote} aria-hidden="true">Arnau Frigola <span>↴</span></figcaption>
              <Image className={styles.portraitOriginal} src={portraitPath} alt="Retrato de Arnau Frigola con gafas azules y un saludo"
                width={portraitSize} height={portraitSize} sizes="(max-width: 760px) 90vw, 560px" preload />
              <div className={styles.portraitLayers} aria-hidden="true">
                <Image className={styles.bareHead} src="/portfolio/arnau-sin-accesorios.webp" alt="" fill
                  loading="eager" sizes="(max-width: 760px) 90vw, 560px" />
                <div className={styles.hat} />
                <div className={styles.glasses}><i /><i /></div>
                <div className={styles.greeting} />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="sobre-mi">
        <div className={styles.shell}>
          <div className={styles.aboutInner}>
            <h2 id="sobre-mi">Soy Arnau.</h2>
            <p>Trabajo contigo desde el primer boceto hasta la publicación. Si hoy gestionas reservas por WhatsApp y cobros en Excel, empezamos por ahí. Te enseño una primera versión y la probamos con tu equipo.</p>
          </div>
        </div>
      </section>
    </>
  );
}
