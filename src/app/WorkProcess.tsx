"use client";

import { BarChart3, Brain, Check, ChevronRight, Ear, Layers3, Rocket } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./work-process.module.css";

const phases = [
  { title: "Listen", icon: Ear, detail: "Escucho a quienes usan la agenda y a quienes tienen que mantenerla al día." },
  { title: "Think", icon: Brain, detail: "Ordeno las peticiones y elijo el problema que podemos resolver primero." },
  { title: "Design & Code", icon: Layers3, detail: "Pruebo el mensaje, diseño la agenda y convierto esa propuesta en código." },
  { title: "Ship", icon: Rocket, detail: "Publico la primera versión para un grupo pequeño y compruebo que funcione en una jornada real." },
  { title: "Keep & Measure", icon: BarChart3, detail: "Mido si la agenda ahorra trabajo y elijo qué conservar o ajustar." },
];

const requests = [
  ["Dirección", "Quiero saber qué clases se han llenado.", 7, 15, -4],
  ["Recepción", "Tengo las reservas entre WhatsApp y una hoja.", 37, 5, 3],
  ["Instructor", "Si cambia una clase, necesito enterarme.", 68, 15, -3],
  ["Alumna", "¿Puedo elegir hora sin escribir a la escuela?", 14, 43, 3],
  ["Administración", "¿Me queda algún pago por cobrar?", 46, 37, -4],
  ["Recepción", "Una misma tabla aparece en dos reservas.", 68, 58, 4],
  ["Instructor", "Ayer cambiamos de instructor dos veces.", 10, 74, -3],
  ["Dirección", "Primero resolvamos los cambios de última hora.", 39, 68, 2],
] as const;

const designViews = ["Titular", "Agenda", "Código"];
const exampleCode = [
  "const huecos = agenda.filter((clase) =>",
  "  clase.instructorDisponible &&",
  "  clase.plazasLibres > 0",
  ");",
  "",
  "return mostrarDisponibilidad(huecos);",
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
        <p className={styles.kicker}>Primera prioridad</p>
        <h3>Una agenda que todos puedan consultar.</h3>
        <p>Si la disponibilidad se actualiza en un solo sitio, recepción y el equipo pueden confirmar una clase sin cruzar mensajes.</p>
      </div>
      <ol className={styles.checklist}>
        <li><span>Ahora</span> Unificar clases y disponibilidad</li>
        <li><span>Después</span> Avisos al cambiar una reserva</li>
        <li><span>Más adelante</span> Informes de ocupación y cobros</li>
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
            <p>Agenda de la escuela</p>
            <h3>Una clase confirmada en menos pasos.</h3>
            <span>Ver horarios <ChevronRight size={14} aria-hidden="true" /></span>
          </div>
        )}
        {view === 1 && (
          <div className={styles.mockAgenda}>
            <h3>Agenda de clases</h3>
            <div className={styles.slots}>
              {["09:00", "10:30", "12:00", "16:00"].map((time, index) => (
                <div key={time}><span>{time}</span><b>{["Kitesurf", "Disponible", "Surf", "Wingfoil"][index]}</b></div>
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
        <p className={styles.kicker}>Primera publicación</p>
        <h3>La agenda, en manos del equipo.</h3>
        <p>Una escuela prueba el flujo completo, desde consultar las plazas hasta cambiar una clase confirmada.</p>
      </div>
      <ul className={styles.checklist}>
        {["Reservas desde móvil", "Disponibilidad del instructor", "Cambios en una clase", "Vista de recepción"].map((item) => (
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
        <p className={styles.kicker}>Ejemplo de medición</p>
        <h3>¿Cuánto trabajo nos ahorra?</h3>
        <p>Si confirmar clases requiere menos mensajes y el equipo sigue usando la agenda, mantenemos el flujo y afinamos los avisos.</p>
      </div>
      <dl className={styles.metrics}>
        <div><dt>Mensajes por reserva</dt><dd>6 <span>→</span> 3</dd></div>
        <div><dt>Tiempo de confirmación</dt><dd>14 <span>→</span> 7 min</dd></div>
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
          <div className={styles.toolbar}><i /><i /><i /><span>Agenda de una escuela · Ejemplo</span></div>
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
