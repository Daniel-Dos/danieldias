/**
 * src/components/LecturesGrid/index.tsx
 * Lista de palestras ordenada da mais recente para a mais antiga.
 * O ano só aparece quando confirmado na fonte.
 */
import React, { useState } from 'react';
import styles from './styles.module.css';

/* ─── DATA ──────────────────────────────────────────────────── */
type Resource = { kind: 'youtube' | 'speakerdeck' | 'slideshare'; url: string };

type Lecture = {
  id:        number;
  title:     string;
  event:     string;
  year?:     number;
  lang:      'pt' | 'es';
  resources: Resource[];
  links?:    { label: string; url: string }[];
};

const LECTURES: Lecture[] = [
  {
    id: 11,
    title: 'Rust para Iniciantes: Do Java/Go para Rust',
    event: 'outro',
    lang: 'pt',
    resources: [
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/ad4c27022b174aeb847e848c148db64b' },
    ],
  },
  {
    id: 9,
    title: 'Todo lo que querías saber sobre MVC en Jakarta EE',
    event: 'Comunidad Hispana JUGs',
    year: 2020,
    lang: 'es',
    resources: [
      { kind: 'youtube', url: 'https://www.youtube.com/embed/o-OoTLqVjNk' },
    ],
  },
  {
    id: 4,
    title: 'Tudo o que você queria saber sobre MVC no Jakarta EE',
    event: 'Campus Party Brasil 2019',
    year: 2019,
    lang: 'pt',
    resources: [
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/0fd8905fffd847a0ae7767026da56460' },
    ],
  },
  {
    id: 6,
    title: 'Todo lo que querías saber sobre MVC en Jakarta EE',
    event: 'Barranquilla JUG',
    year: 2019,
    lang: 'es',
    resources: [
      { kind: 'youtube',     url: 'https://www.youtube.com/embed/dUrP9C0iXqE' },
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/727817975f4a43f2bf45a0e0b606db08' },
    ],
    links: [{ label: 'mvc-cxf-tomee', url: 'https://github.com/soujava/mvc-cxf-tomee' }],
  },
  {
    id: 5,
    title: 'Conviértete en un Contributor de Open Source con Apache TomEE',
    event: 'SouJava ES',
    year: 2019,
    lang: 'es',
    resources: [
      { kind: 'youtube',    url: 'https://www.youtube.com/embed/3XZjdiVGVbM' },
      { kind: 'slideshare', url: 'https://www.slideshare.net/slideshow/embed_code/key/7ZMD6RSvCoAPwG?startSlide=1' },
    ],
  },
  {
    id: 8,
    title: 'Cómo contribuir en proyectos Open Source',
    event: 'HackDay Comunidad Hispana JUGs',
    year: 2019,
    lang: 'es',
    resources: [
      { kind: 'youtube', url: 'https://www.youtube.com/embed/0bVqbh7TBY4' },
    ],
  },
  {
    id: 7,
    title: 'Simplificando la persistencia de datos con Apache DeltaSpike Data',
    event: 'JUG Nicaragua',
    year: 2019,
    lang: 'es',
    resources: [
      { kind: 'youtube',     url: 'https://www.youtube.com/embed/djM51tlJuLs' },
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/0a743a36397d400c94aa48fb8d5f30c5' },
    ],
    links: [{ label: 'JUGNicaragua code', url: 'https://github.com/Daniel-Dos/danieldiasjava-palestras/tree/master/JUGNicaragua' }],
  },
  {
    id: 2,
    title: '#TCMaoNaMassa: Eclipse Krazo (MVC) Live Code',
    event: 'TDC',
    year: 2019,
    lang: 'pt',
    resources: [
      { kind: 'youtube', url: 'https://www.youtube.com/embed/e5gsX5lMlrY' },
    ],
    links: [
      { label: 'eclipse-krazo-demo', url: 'https://github.com/Daniel-Dos/eclipse-krazo-demo' },
      { label: 'MVC1.0.Ozark',       url: 'https://github.com/Adopt-a-JSR/MVC1.0.Ozark' },
      { label: 'Spec',               url: 'https://github.com/eclipse-ee4j/krazo' },
    ],
  },
  {
    id: 1,
    title: 'JSR-371 Model-View-Controller',
    event: 'SouJava',
    year: 2018,
    lang: 'pt',
    resources: [
      { kind: 'youtube',     url: 'https://www.youtube.com/embed/hRQ5E80ehdw' },
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/2a196cec68bf4bbc908ba15e96d0899f' },
    ],
  },
  {
    id: 10,
    title: 'Tornando-se um contribuidor Open Source com Apache TomEE',
    event: 'SouJava',
    lang: 'pt',
    resources: [
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/1ac6c18f968c4a60901ffbd2263c8132' },
    ],
  },
  {
    id: 3,
    title: 'Simplificando persistência de Dados com Apache DeltaSpike Data',
    event: 'Estácio',
    lang: 'pt',
    resources: [
      { kind: 'speakerdeck', url: 'https://speakerdeck.com/player/11f5c1b15782410a97e7bb49a42bf0a2' },
    ],
  },
];

/* ─── ICONS ─────────────────────────────────────────────────── */
const KIND_LABEL: Record<Resource['kind'], string> = {
  youtube:     '▶ YouTube',
  speakerdeck: '🗂 Slides',
  slideshare:  '📊 SlideShare',
};
const KIND_COLOR: Record<Resource['kind'], string> = {
  youtube:     '#ce412b',
  speakerdeck: '#c9962f',
  slideshare:  '#f89820',
};

/* ─── COMPONENT ─────────────────────────────────────────────── */
type OpenState = { lectureId: number; resourceIndex: number } | null;

export default function LecturesGrid() {
  const [open, setOpen] = useState<OpenState>(null);

  const toggle = (lectureId: number, resourceIndex: number) => {
    setOpen(prev =>
      prev?.lectureId === lectureId && prev?.resourceIndex === resourceIndex
        ? null
        : { lectureId, resourceIndex }
    );
  };

  return (
    <div className={styles.root}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.headerBar}>
          <div className={styles.dots}>
            <span className={styles.dotR}/><span className={styles.dotY}/><span className={styles.dotG}/>
          </div>
          <span className={styles.headerTitle}>palestras.rs</span>
          <span className={styles.headerCount}>{LECTURES.length} palestras</span>
        </div>
        <div className={styles.headerMeta}>
          <span className={styles.comment}>{'// palestras, workshops e live coding'}</span>
        </div>
      </div>

      {/* ── Lectures ── */}
      <div className={styles.list}>
        {LECTURES.map(lecture => (
          <div key={lecture.id} className={styles.card}>

            <div className={styles.yearCol}>
              {lecture.year ? (
                <span className={styles.year}>{lecture.year}</span>
              ) : (
                <span className={styles.yearPending}>a confirmar</span>
              )}
            </div>

            <div className={styles.cardBody}>

              <div className={styles.cardTop}>
                <h3 className={styles.cardTitle}>{lecture.title}</h3>
                <div className={styles.cardMeta}>
                  <span className={styles.cardEvent}>{lecture.event}</span>
                  {lecture.lang === 'es' && (
                    <span className={`${styles.langBadge} ${styles.langEs}`}>🇪🇸 es</span>
                  )}
                </div>
              </div>

              {/* resource buttons */}
              <div className={styles.cardResources}>
                {lecture.resources.map((res, ri) => {
                  const isOpen = open?.lectureId === lecture.id && open?.resourceIndex === ri;
                  return (
                    <button
                      key={ri}
                      className={`${styles.resBtn} ${isOpen ? styles.resBtnActive : ''}`}
                      style={{ '--accent': KIND_COLOR[res.kind] } as React.CSSProperties}
                      onClick={() => toggle(lecture.id, ri)}
                    >
                      {KIND_LABEL[res.kind]}
                      <span className={styles.resBtnArrow}>{isOpen ? '▲' : '▼'}</span>
                    </button>
                  );
                })}
              </div>

              {/* inline iframe — only renders when open */}
              {lecture.resources.map((res, ri) => {
                const isOpen = open?.lectureId === lecture.id && open?.resourceIndex === ri;
                if (!isOpen) return null;
                return (
                  <div key={ri} className={styles.iframeWrap}>
                    <div className={styles.iframeBar}>
                      <span className={styles.iframeBarTitle}>{KIND_LABEL[res.kind]}</span>
                      <button className={styles.iframeClose} onClick={() => setOpen(null)}>✕</button>
                    </div>
                    <iframe
                      src={res.url}
                      allowFullScreen
                      loading="lazy"
                      className={styles.iframe}
                      title={lecture.title}
                    />
                  </div>
                );
              })}

              {/* external links */}
              {lecture.links && (
                <div className={styles.cardLinks}>
                  {lecture.links.map(link => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      {'⎋ '}{link.label}
                    </a>
                  ))}
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
