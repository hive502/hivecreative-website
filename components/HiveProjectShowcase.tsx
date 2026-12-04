'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import styles from './HiveProjectShowcase.module.css';

const projects = [
  {
    id: 'osorio',
    name: 'Osorio Insurance & Business',
    web: '/images/portfolio/osorio-desktop-hero.webp',
    mobile: '/images/portfolio/osorio-mobile-hero.webp',
    es: { label: 'Diseño web bilingüe', description: 'Dos líneas de servicio con recorridos claros y contacto directo, en español e inglés.' },
    en: { label: 'Bilingual web design', description: 'Two clear paths for the business’s services, with direct contact in English and Spanish.' },
  },
  {
    id: 'amipaw',
    name: 'Amipaw',
    web: '/images/portfolio/amipaw-web-preview.jpg',
    mobile: null,
    es: { label: 'Diseño web · vista previa', description: 'Sitio de presentación de Amipaw, un producto propio para organizar el cuidado cotidiano de mascotas.' },
    en: { label: 'Web design · preview', description: 'The introduction site for Amipaw, an in-house product for organising everyday pet care.' },
  },
] as const;

const copy = {
  en: {
    label: 'Our work', title: 'Selected work', tabs: 'Website projects', previous: 'Previous project', next: 'Next project',
    app: 'Amipaw mobile app', appStatus: 'iPhone and Android · private testing',
    appBody: 'Pet profiles, reminders and everyday care logs, including meals and walks.',
    home: 'Amipaw test build: today’s care for the sample pet Biscuit',
    care: 'Amipaw test build: meals and walks for the sample pet',
  },
  es: {
    label: 'Nuestro trabajo', title: 'Proyectos seleccionados', tabs: 'Proyectos web', previous: 'Proyecto anterior', next: 'Siguiente proyecto',
    app: 'App móvil de Amipaw', appStatus: 'iPhone y Android · pruebas privadas',
    appBody: 'Fichas de mascotas, recordatorios y registros de cuidados como comidas y paseos.',
    home: 'Versión de prueba de Amipaw: cuidados de hoy para la mascota de ejemplo Biscuit',
    care: 'Versión de prueba de Amipaw: comidas y paseos de la mascota de ejemplo',
  },
};

export default function HiveProjectShowcase({ locale }: { locale: 'es' | 'en' }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const t = copy[locale];
  const project = projects[current];

  function move(step: number) {
    setCurrent((current + step + projects.length) % projects.length);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const target = {
      ArrowLeft: (current - 1 + projects.length) % projects.length,
      ArrowRight: (current + 1) % projects.length,
      Home: 0,
      End: projects.length - 1,
    }[event.key];

    if (target === undefined) return;
    event.preventDefault();
    setCurrent(target);
    tabs.current[target]?.focus();
  }

  return (
    <section className={`band-cream section ${styles.work}`} id="work" aria-labelledby="project-showcase-heading">
      <div className="shell">
        <p className="label">{t.label}</p>
        <h2 id="project-showcase-heading" className="h2 mt-3">{t.title}</h2>
        <div className={styles.controls}>
          <div role="tablist" aria-label={t.tabs} className={styles.tabs}>
            {projects.map((item, index) => (
              <button key={item.id} ref={(node) => { tabs.current[index] = node; }}
                type="button" role="tab" id={`project-tab-${item.id}`} aria-selected={index === current}
                aria-controls={`project-panel-${item.id}`} tabIndex={index === current ? 0 : -1}
                onClick={() => setCurrent(index)} onKeyDown={onTabKey}>
                {item.name}
              </button>
            ))}
          </div>
          <div className={styles.arrows}>
            <button type="button" aria-label={t.previous} onClick={() => move(-1)}><span aria-hidden="true">‹</span></button>
            <button type="button" aria-label={t.next} onClick={() => move(1)}><span aria-hidden="true">›</span></button>
          </div>
        </div>
        {projects.map((item, index) => (
          <div key={item.id} id={`project-panel-${item.id}`} role="tabpanel" tabIndex={0}
            aria-labelledby={`project-tab-${item.id}`} hidden={index !== current}>
            {index === current && (
              <div className={styles.slide}>
                <div className={styles.website}>
                  <img src={project.web} alt="" width={800} height={450} loading="lazy" />
                  {project.mobile && <img src={project.mobile} alt="" width={240} height={520} loading="lazy" className={styles.phone} />}
                </div>
                <div className={styles.details}>
                  <span>{project[locale].label}</span>
                  <h3>{project.name}</h3>
                  <p>{project[locale].description}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        <div className={styles.app}>
          <div className={styles.details}>
            <span>{t.appStatus}</span>
            <h3>{t.app}</h3>
            <p>{t.appBody}</p>
          </div>
          <div className={styles.phones}>
            <img src="/images/portfolio/amipaw-app-home.jpg" alt={t.home} width={1206} height={1900} loading="lazy" />
            <img src="/images/portfolio/amipaw-app-care.jpg" alt={t.care} width={1206} height={1900} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
