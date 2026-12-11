"use client";

import { BarChart3, Brain, Check, ChevronRight, Ear, Layers3, Rocket } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./work-process.module.css";

const phases = [
  { title: "Listen", icon: Ear, detail: "Empiezo preguntando qué quiere vender el cliente o qué trabajo necesita simplificar." },
  { title: "Think", icon: Brain, detail: "Convierto lo que me cuentan en una propuesta con alcance, precio y una primera entrega." },
  { title: "Design & Code", icon: Layers3, detail: "Diseño la página que explica la oferta y programo el flujo principal del producto." },
  { title: "Ship", icon: Rocket, detail: "Publico la web o abro una demo para que el cliente pueda probar el producto antes de decidir." },
  { title: "Keep & Measure", icon: BarChart3, detail: "Sigo las consultas, las ventas y el uso del producto para decidir qué mejorar." },
];

const requests = [
  ["Negocio local", "Quiero una web que me traiga solicitudes de presupuesto.", 7, 15, -4],
  ["Operaciones", "Tenemos incidencias en WhatsApp y tareas en Excel.", 37, 5, 3],
  ["Equipo", "Cada turno necesita ver qué queda pendiente.", 68, 15, -3],
  ["Cliente", "¿Puedo entender el servicio y pedir precio desde el móvil?", 14, 43, 3],
  ["Gerencia", "Quiero probar el software con mi equipo antes de comprarlo.", 46, 37, -4],
  ["Ventas", "Nos piden una demo antes de decidir.", 68, 58, 4],
  ["Operaciones", "Perdemos tiempo buscando quién lleva cada tarea.", 10, 74, -3],
  ["Dirección", "¿Qué podemos lanzar primero y cuánto va a costar?", 39, 68, 2],
] as const;

const designViews = ["Titular", "Producto", "Código"];
const exampleCode = [
  "export function BotonPresupuesto() {",
  "  return (",
  '    <a href="#presupuesto">Pedir presupuesto</a>',
  "  );",
  "}",
].join("\n");

function ListenScene() {
  return (
    <div className={styles.notes}>
      {requests.map(([person, text, x, y, angle], index) => (
        <div className={styles.note} key={text} style={{
          "--x": `${x}%`, "--y": `${y}%`, "--angle": `${angle}deg`, "--delay": `${index * .038}s`,
        } as CSSProperties}>
          <span>{person}</span>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function ThinkScene() {
  return (
    <div className={styles.scene}>
      <div>
        <p className={styles.kicker}>Propuesta de trabajo</p>
        <h3>Qué construyo y qué te entrego.</h3>
        <p>Si el objetivo es captar clientes, preparo una web con una oferta clara y un contacto fácil. Si el problema es interno, defino qué debe resolver la primera versión del software.</p>
      </div>
      <ol className={styles.checklist}>
        <li><span>Ahora</span> Acordar alcance y presupuesto</li>
        <li><span>Después</span> Preparar una primera versión</li>
        <li><span>Más adelante</span> Añadir mejoras según el uso</li>
      </ol>
    </div>
  );
}

function DesignScene({ view, setView }: { view: number; setView: (index: number) => void }) {
  return (
    <div className={styles.design}>
      <div className={styles.viewPicker} role="group" aria-label="Vistas de diseño">
        {designViews.map((label, index) => (
          <button key={label} type="button" aria-pressed={view === index} onClick={() => setView(index)}>{label}</button>
        ))}
      </div>
      <div className={styles.designArt} key={view}>
        {view === 0 && (
          <div className={styles.mockHeadline}>
            <p>Ejemplo de página comercial</p>
            <h3>Tu servicio, claro desde el primer clic.</h3>
            <span>Pedir presupuesto <ChevronRight size={14} aria-hidden="true" /></span>
          </div>
        )}
        {view === 1 && (
          <div className={styles.mockAgenda}>
            <h3>Panel de operaciones</h3>
            <div className={styles.slots}>
              {["Incidencias", "Tareas", "Equipo", "Seguimiento"].map((area, index) => (
                <div key={area}><span>{area}</span><b>{["Por resolver", "Asignadas", "Responsables", "Estado"][index]}</b></div>
              ))}
            </div>
          </div>
        )}
        {view === 2 && <pre className={styles.mockCode}><code>{exampleCode}</code></pre>}
      </div>
    </div>
  );
}

function ShipScene() {
  return (
    <div className={styles.scene}>
      <div>
        <p className={styles.kicker}>Lanzamiento y venta</p>
        <h3>De la primera demo al lanzamiento.</h3>
        <p>Enseño una demo con un caso cercano al cliente. Si encaja, acordamos el presupuesto o el piloto y publico la primera versión.</p>
      </div>
      <ul className={styles.checklist}>
        {["Demo del flujo principal", "Propuesta con precio y alcance", "Pruebas en móvil y escritorio", "Publicación y entrega"].map((item) => (
          <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
        ))}
      </ul>
    </div>
  );
}

function MeasureScene() {
  return (
    <div className={styles.scene}>
      <div>
        <p className={styles.kicker}>Después de publicar</p>
        <h3>¿Está generando negocio?</h3>
        <p>En una web reviso qué visitas acaban en una solicitud y cuáles se convierten en ventas. En software miro qué demos pasan a piloto y qué funciones vuelve a usar el equipo.</p>
      </div>
      <dl className={styles.metrics}>
        <div><dt>Web a medida</dt><dd>Visitas <span>→</span> solicitudes</dd></div>
        <div><dt>Producto de software</dt><dd>Demos <span>→</span> pilotos</dd></div>
      </dl>
    </div>
  );
}

export function WorkProcess() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [scrollView, setScrollView] = useState(0);
  const [manualView, setManualView] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const track = section.current;
    const frame = pin.current;
    if (!track || !frame) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 740px)");
    let raf = 0;
    let previousPhase = -1;

    function sync() {
      raf = 0;
      if (!track || !frame || !motion.matches) return;
      const bounds = track.getBoundingClientRect();
      const offset = parseFloat(getComputedStyle(frame).top) || 0;
      const range = Math.max(1, bounds.height - frame.offsetHeight);
      const position = Math.min(4.999, Math.max(0, ((offset - bounds.top) / range) * phases.length));
      const next = Math.floor(position);

      if (previousPhase !== next) {
        previousPhase = next;
        setPhase(next);
        setManualView(null);
      }
      if (next === 2) setScrollView(Math.floor((position - 2) * designViews.length));
    }

    function schedule() {
      if (!raf && motion.matches) raf = requestAnimationFrame(sync);
    }

    function syncMode() {
      setPinned(motion.matches);
      previousPhase = -1;
      schedule();
    }

    syncMode();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", syncMode);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", syncMode);
      cancelAnimationFrame(raf);
    };
  }, []);

  function selectPhase(index: number) {
    setPhase(index);
    setScrollView(0);
    setManualView(null);
    const track = section.current;
    const frame = pin.current;
    if (!pinned || !track || !frame) return;
    const offset = parseFloat(getComputedStyle(frame).top) || 0;
    const range = Math.max(1, track.offsetHeight - frame.offsetHeight);
    window.scrollTo({
      top: window.scrollY + track.getBoundingClientRect().top - offset + range * ((index + .08) / phases.length),
      behavior: "instant",
    });
  }

  return (
    <section ref={section} className={styles.process} data-pinned={pinned} id="proceso" aria-labelledby="process-title">
      <div className={styles.pin} ref={pin}>
        <h2 id="process-title">Así trabajo</h2>
        <div className={styles.phases} role="group" aria-label="Fases de trabajo">
          {phases.map(({ title, icon: Icon }, index) => (
            <button type="button" key={title} aria-pressed={phase === index} onClick={() => selectPhase(index)}>
              <Icon size={18} aria-hidden="true" />{title}
            </button>
          ))}
        </div>
        <div className={styles.window}>
          <div className={styles.toolbar}><i /><i /><i /><span>De la primera conversación a la venta · Ejemplos</span></div>
          <div className={styles.panel} key={phase}>
            {phase === 0 && <ListenScene />}
            {phase === 1 && <ThinkScene />}
            {phase === 2 && <DesignScene view={manualView ?? scrollView} setView={setManualView} />}
            {phase === 3 && <ShipScene />}
            {phase === 4 && <MeasureScene />}
          </div>
        </div>
        <p className={styles.phaseSummary}><strong>{phases[phase].title}.</strong> {phases[phase].detail}</p>
      </div>
    </section>
  );
}
