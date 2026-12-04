'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import styles from './HiveAssistantLanding.module.css';

const words = {
  es: {
    eyebrow: 'Asistentes de IA para pequeñas empresas', first: 'La IA prepara.', second: 'Su equipo decide.',
    lead: 'Organice consultas y prepare borradores en español e inglés. Una persona de su equipo revisa cada respuesta antes de enviarla.',
    call: 'Solicitar llamada gratuita', demoLink: 'Probar la demo', demo: 'De la consulta al borrador', fictional: 'Simulación · Logística',
    received: 'Solicitud recibida', draft: 'Borrador del asistente', review: 'Revisión humana',
    reviewAction: 'Simular revisión', escalate: 'Simular derivación',
    done: 'Revisión simulada. No se ha enviado ningún mensaje.', sentToTeam: 'Derivación simulada. El caso queda con el responsable.',
    sample: 'Ejemplo ficticio. La demo no se conecta a ninguna cuenta.',
    processLabel: 'Cómo trabajamos', process: 'Primero entendemos su negocio.', processIntro: 'Empezamos con un proceso, sus herramientas y las reglas de su equipo.',
    steps: [
      ['Llamada de encaje', 'En 20 minutos identificamos una tarea que valga la pena mejorar.'],
      ['Cuestionario a medida', 'Revisamos volumen, canales, idiomas, responsables, excepciones y aprobaciones.'],
      ['Diseño y pruebas', 'Acordamos qué puede preparar el asistente y probamos el flujo con ejemplos sin datos sensibles.'],
      ['Entrega y soporte', 'Documentamos el proceso y enseñamos a su equipo a revisar, corregir y detener una rutina.'],
    ],
    assessment: 'Diagnóstico de un proceso', optional: 'Opcional · $129 USD', assessmentBody: 'Si hace falta definir el flujo, le entregamos un mapa escrito con pasos, responsables y reglas. Se descuentan los $129 de la instalación si contrata en 60 días.',
    plans: 'Un asistente o un equipo.', plansLabel: 'Planes de IA · USD', plansIntro: 'Elija según quién va a usar el asistente y lo que necesita organizar.',
    products: [
      ['Asistente personal', 'Configure su Dot de ChatGPT para organizar correo, pendientes y un proyecto activo.'],
      ['Equipo de asistentes', 'Configure especialistas con Grok Bot para tareas de ventas, operaciones u otros procesos definidos con su negocio.'],
    ],
    setup: 'Instalación', monthly: 'Al mes de soporte', total: 'Total de los primeros 3 meses', enquire: 'Consultar el plan',
    terms: 'Soporte obligatorio los primeros tres meses. Puede cancelar antes del siguiente cobro después del mínimo. Las plataformas y el consumo se pagan aparte. La instalación se cobra al aceptar y el soporte comienza al poner en marcha el asistente.',
    servicesLabel: 'Servicios', services: 'También diseñamos y construimos', extras: [
      ['Sitios web desde $499 USD', 'Una web para explicar qué hace su negocio y facilitar el contacto. Si también necesita gestionar las consultas entrantes, podemos preparar una propuesta Web + IA.'],
      ['Apps para iPhone y Android', 'Diseño y desarrollo de aplicaciones móviles a medida para las tareas que quiere resolver.'],
      ['Contenido para redes', 'Imágenes y vídeos cortos por encargo, con formatos y alcance acordados en cada propuesta.'],
    ],
    extrasCta: 'Consultar por un proyecto', websiteCta: 'Ver planes web',
    cases: [
      ['Faltan datos', 'Hola, quiero enviar dos cajas de Oklahoma City a Monterrey. ¿Cuánto cuesta?', 'Faltan peso, medidas y contenido', '¿Nos puede indicar el peso, las medidas y el contenido de cada caja? Así el equipo podrá preparar la cotización.', 'Pendiente de revisión. Su equipo puede editar el borrador antes de enviarlo.'],
      ['Consulta completa', 'Quiero enviar ropa de Tulsa a Houston. La caja pesa 8 kg y mide 40 × 30 × 25 cm.', 'Datos disponibles', 'Gracias. Tenemos destino, contenido y medidas. El equipo revisará su solicitud para preparar una cotización.', 'Su equipo comprueba los datos antes de cotizar.'],
      ['Incidencia', 'Mi paquete llegó dañado. ¿Cómo lo resuelvo?', 'Derivar a una persona', 'Lamentamos lo ocurrido. ¿Puede compartir el número de seguimiento? Una persona de nuestro equipo revisará el caso.', 'Un responsable revisa la incidencia y decide el siguiente paso.'],
    ],
  },
  en: {
    eyebrow: 'AI assistants for small businesses', first: 'AI drafts.', second: 'Your team decides.',
    lead: 'Organise enquiries and draft replies in English and Spanish. Someone on your team reviews each response before it goes out.',
    call: 'Request a free call', demoLink: 'Try the demo', demo: 'From enquiry to draft', fictional: 'Simulation · Logistics',
    received: 'Incoming enquiry', draft: 'Assistant draft', review: 'Human review',
    reviewAction: 'Simulate review', escalate: 'Simulate handoff',
    done: 'Review simulated. No message was sent.', sentToTeam: 'Handoff simulated. The case is ready for the person responsible.',
    sample: 'Fictional example. The demo does not connect to an account.',
    processLabel: 'How we work', process: 'First we understand your business.', processIntro: 'We start with one workflow, the tools you use and your team’s rules.',
    steps: [
      ['Free introductory call', 'In 20 minutes we identify a task worth improving.'],
      ['Tailored questionnaire', 'We review volume, channels, languages, responsibilities, exceptions and approvals.'],
      ['Design and testing', 'We agree on what the assistant can prepare and test the workflow with non-sensitive examples.'],
      ['Handover and support', 'We document the process and show your team how to review, correct or stop a routine.'],
    ],
    assessment: 'Workflow assessment', optional: 'Optional · $129 USD', assessmentBody: 'If the workflow needs defining, you get a written map of the steps, responsibilities and rules. The $129 goes towards setup if you proceed within 60 days.',
    plans: 'One assistant or a team.', plansLabel: 'AI plans · USD', plansIntro: 'Choose based on who will use the assistant and what they need to organise.',
    products: [
      ['Personal assistant', 'Set up your ChatGPT Dot to organise email, to-dos and one active project.'],
      ['Team of assistants', 'Set up Grok Bot specialists for sales, operations or other tasks agreed with your business.'],
    ],
    setup: 'Setup', monthly: 'Monthly support', total: 'Total for the first 3 months', enquire: 'Ask about this plan',
    terms: 'Support is required for the first three months. You can cancel before the next charge after that. Platforms and usage are billed separately. Setup is charged when you accept, and support starts at launch.',
    servicesLabel: 'Services', services: 'We also design and build', extras: [
      ['Websites from $499 USD', 'A website that explains what your business does and makes it easy to get in touch. If you also need to manage enquiries, we can scope a website and AI project.'],
      ['iPhone and Android apps', 'Custom mobile app design and development for the jobs you want to make easier.'],
      ['Social content', 'Commissioned images and short videos, with formats and scope agreed in each proposal.'],
    ],
    extrasCta: 'Ask about a project', websiteCta: 'View website plans',
    cases: [
      ['Missing details', 'I need to send two boxes from Oklahoma City to Monterrey. How much will it cost?', 'Weight, size and contents needed', 'Could you share the weight, dimensions and contents of each box? Our team can then prepare your quote.', 'Awaiting review. Your team can edit the draft before sending.'],
      ['Complete enquiry', 'I want to send clothing from Tulsa to Houston. The box weighs 8 kg and measures 40 × 30 × 25 cm.', 'Details available', 'Thanks. We have the destination, contents and dimensions. Our team will review your request to prepare a quote.', 'Your team verifies the details before quoting.'],
      ['An issue', 'My package arrived damaged. How can I resolve it?', 'Route to a person', 'We’re sorry this happened. Could you share the tracking number? Someone on our team will review it.', 'The person responsible will review the case and decide what happens next.'],
    ],
  },
};

const prices = [
  { setup: '$390', monthly: '$75', total: '$615' },
  { setup: '$790', monthly: '$165', total: '$1,285' },
];

/*
 * Honeycomb network in the hero: cells of the band's hex tile (56 x 98, right-aligned in
 * globals.css) light up one after another, joined by faint lines, like an automation
 * connecting. Pure CSS animation, decorative, hidden from assistive tech, static under
 * reduced motion. Centres follow the tile: (28 + 56i, 33.5 + 98j) and (56i, 82.5 + 98j),
 * counted from the top-right corner of a 560 px wide box.
 */
const HEX_R = 32.6;
const NETWORK: Array<[number, number]> = [
  [532, 33.5], [504, 82.5], [476, 131.5], [420, 131.5], [392, 82.5], [336, 82.5], [364, 131.5], [448, 180.5], [504, 180.5],
];
const hexPath = ([x, y]: [number, number]) =>
  `M${x} ${y - HEX_R}L${x + 28} ${y - HEX_R / 2}V${y + HEX_R / 2}L${x} ${y + HEX_R}L${x - 28} ${y + HEX_R / 2}V${y - HEX_R / 2}Z`;

function HiveNetwork() {
  return (
    <svg className={styles.network} viewBox="0 0 560 240" aria-hidden="true" focusable="false">
      {NETWORK.slice(1).map(([x, y], i) => (
        <line key={`l${i}`} x1={NETWORK[i][0]} y1={NETWORK[i][1]} x2={x} y2={y}
          style={{ animationDelay: `${i * 1.1 + 0.55}s` }} />
      ))}
      {NETWORK.map((c, i) => (
        <path key={`c${i}`} d={hexPath(c)} style={{ animationDelay: `${i * 1.1}s` }} />
      ))}
    </svg>
  );
}

/** Demo autoplay timing: each stage of the flow, then a longer hold before the next case. */
const STEP_MS = 1900;
const HOLD_MS = 3200;

export default function HiveAssistantLanding({ locale }: { locale: 'es' | 'en' }) {
  const [scenario, setScenario] = useState(0);
  const [reviewed, setReviewed] = useState(false);
  // Autoplay: off until mounted (server HTML shows the whole flow), never for reduced
  // motion, and off for good once the visitor picks a tab or presses the action.
  const [auto, setAuto] = useState(false);
  const [stage, setStage] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const demoRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const t = words[locale];
  const selected = t.cases[scenario];
  const issue = scenario === 2;
  const playing = auto && !hovered && !focused && visible;

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    setAuto(true);
    const stopOnReduce = () => { if (reduce.matches) setAuto(false); };
    reduce.addEventListener('change', stopOnReduce);
    return () => reduce.removeEventListener('change', stopOnReduce);
  }, []);

  // Pause while the tab is hidden or the demo is off screen.
  useEffect(() => {
    if (!auto) return;
    const el = demoRef.current;
    let onScreen = true;
    const update = () => setVisible(onScreen && document.visibilityState === 'visible');
    const io = el && 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); })
      : null;
    if (io && el) io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => { io?.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [auto]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (stage < 2) setStage(stage + 1);
      else { setStage(0); setScenario((scenario + 1) % t.cases.length); }
    }, stage < 2 ? STEP_MS : HOLD_MS);
    return () => window.clearTimeout(id);
  }, [playing, stage, scenario, t.cases.length]);

  const pick = (index: number) => { setAuto(false); setScenario(index); setReviewed(false); };
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = t.cases.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    pick(next);
    tabRefs.current[next]?.focus();
  };
  return (
    <>
      <section className={`band-ink ${styles.hero}`} aria-labelledby="hive-hero-title">
        <HiveNetwork />
        <div className={styles.heroInner}>
          <div>
            <p className={styles.label}>{t.eyebrow}</p>
            <h1 id="hive-hero-title">
              <span className={styles.line}>{t.first}</span>{' '}
              <span className={`accent ${styles.line}`}>{t.second}</span>
            </h1>
            <p className={styles.lead}>{t.lead}</p>
            <div className={styles.actions}>
              <a className="btn-primary" href="#contact">{t.call}</a>
              <a className="btn-secondary" href="#demo">{t.demoLink}</a>
            </div>
          </div>
          <section className={styles.demo} id="demo" aria-labelledby="hive-demo-title" ref={demoRef}
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
            <header><h2 id="hive-demo-title">{t.demo}</h2><span>{t.fictional}</span></header>
            <div role="tablist" aria-label={t.demo} className={styles.tabs}>
              {t.cases.map(([label], index) => (
                <button key={label} type="button" role="tab" id={`hive-demo-tab-${index}`}
                  aria-selected={scenario === index} aria-controls="hive-demo-panel"
                  tabIndex={scenario === index ? 0 : -1}
                  ref={(el) => { tabRefs.current[index] = el; }}
                  onClick={() => pick(index)} onKeyDown={(event) => onTabKey(event, index)}>{label}</button>
              ))}
            </div>
            <div className={styles.flow} role="tabpanel" id="hive-demo-panel" aria-labelledby={`hive-demo-tab-${scenario}`}>
              <div className={styles.cards} key={scenario} data-auto={auto || undefined} data-stage={stage}>
                <article data-on={!auto || stage === 0}><h3>{t.received}</h3><p>{selected[1]}</p></article>
                <article data-on={!auto || stage === 1}><h3>{t.draft}</h3><span>{selected[2]}</span><p>{selected[3]}</p></article>
                <article data-on={!auto || stage === 2}>
                  <h3>{t.review}</h3>
                  <p>{reviewed ? (issue ? t.sentToTeam : t.done) : selected[4]}</p>
                  <button type="button" aria-disabled={reviewed} onClick={() => { setAuto(false); setReviewed(true); }}>
                    {issue ? t.escalate : t.reviewAction}
                  </button>
                </article>
              </div>
            </div>
            <span className="sr-only" role="status">{auto ? '' : reviewed ? (issue ? t.sentToTeam : t.done) : selected[2]}</span>
            <p className={styles.note}>{t.sample}</p>
          </section>
        </div>
      </section>

      <section className={styles.paper} id="process">
        <div className={styles.inner}>
          <span className={styles.label}>{t.processLabel}</span>
          <h2>{t.process}</h2>
          <p className={styles.intro}>{t.processIntro}</p>
          <div className={styles.process}>
            <div className={styles.steps}>{t.steps.map(([heading, content]) => (
              <article key={heading}><h3>{heading}</h3><p>{content}</p></article>
            ))}</div>
            <aside><span className={styles.label}>{t.optional}</span><h3>{t.assessment}</h3><p>{t.assessmentBody}</p></aside>
          </div>
        </div>
      </section>

      <section className={`band-ink ${styles.planBand}`} id="ai-plans">
        <div className={styles.inner}>
          <span className={styles.label}>{t.plansLabel}</span>
          <h2>{t.plans}</h2>
          <p className={styles.intro}>{t.plansIntro}</p>
          <div className={styles.plans}>{t.products.map(([name, description], index) => (
            <article key={name}>
              <h3>{name}</h3><p>{description}</p>
              <dl>
                <div><dt>{t.setup}</dt><dd>{prices[index].setup}</dd></div>
                <div><dt>{t.monthly}</dt><dd>{prices[index].monthly}</dd></div>
              </dl>
              <p><strong>{prices[index].total}</strong> · {t.total}</p>
              <a className={index === 0 ? 'btn-primary' : 'btn-dark'} href="#contact">{t.enquire}</a>
            </article>
          ))}</div>
          <p className={styles.terms}>{t.terms}</p>
        </div>
      </section>
      <section className={styles.paper} id="services">
        <div className={styles.inner}>
          <span className={styles.label}>{t.servicesLabel}</span>
          <h2>{t.services}</h2>
          <div className={styles.services}>{t.extras.map(([name, description], index) => (
            <article key={name}>
              <h3>{name}</h3><p>{description}</p>
              <a href={index === 0 ? '#pricing' : '#contact'}>{index === 0 ? t.websiteCta : t.extrasCta}</a>
            </article>
          ))}</div>
        </div>
      </section>
    </>
  );
}
