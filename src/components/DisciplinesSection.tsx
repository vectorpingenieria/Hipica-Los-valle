import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DisciplineIcon, type PosterIconType } from './EquestrianArtwork';

export interface DisciplineItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: PosterIconType;
  audience: string;
  format: string;
  summary: string;
  highlights: string[];
}

const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'iniciacion',
    number: '01',
    title: 'Iniciación y primeros pasos',
    subtitle: 'Confianza, postura y equilibrio desde el primer día',
    icon: 'iniciacion',
    audience: 'Niños desde 4 años y adultos principiantes',
    format: 'Grupos de 3 a 4 personas o individual',
    summary:
      'Pensada para quienes se suben a un caballo por primera vez o buscan ganar seguridad en los tres aires. Trabajamos el asiento, el uso suave de las ayudas y la conexión con el caballo en un entorno tranquilo.',
    highlights: [
      'Acompañamiento cercano en pista desde la primera toma de contacto',
      'Trabajo progresivo al paso, trote y galope según el ritmo del jinete',
      'Caballos y ponis nobles acostumbrados a alumnos de todas las edades',
    ],
  },
  {
    id: 'doma',
    number: '02',
    title: 'Doma clásica',
    subtitle: 'Precisión, armonía y evolución técnica en pista',
    icon: 'doma',
    audience: 'Jinetes con base previa y nivel medio o avanzado',
    format: 'Grupos reducidos por nivel homogéneo',
    summary:
      'Perfeccionamos la posición del jinete, la impulsión, el contacto y la rectitud del caballo mediante ejercicios en pista adaptados a cada binomio.',
    highlights: [
      'Transiciones limpias, figuras de pista y control del ritmo',
      'Mejora de la coordinación entre piernas, asiento y manos',
      'Preparación progresiva de reprises y técnica individual',
    ],
  },
  {
    id: 'salto',
    number: '03',
    title: 'Salto',
    subtitle: 'Control en recorrido, ritmo y superación de obstáculos',
    icon: 'salto',
    audience: 'Niños y adultos con dominio básico del galope',
    format: 'Máximo 3 o 4 binomios en pista',
    summary:
      'Entrenamiento progresivo desde barras en el suelo y crucetas hasta recorridos completos de salto, priorizando siempre la seguridad y el equilibrio.',
    highlights: [
      'Trabajo de barras de tranqueo y cálculo de distancias',
      'Posición en suspensión, giros y control tras la recepción',
      'Alturas adaptadas progresivamente al nivel de cada alumno',
    ],
  },
];

interface ServiceCard {
  id: string;
  activityValue: string;
  title: string;
  meta: string;
  icon: PosterIconType;
  description: string;
  wide?: boolean;
}

const SERVICES: ServiceCard[] = [
  {
    id: 'grupos',
    activityValue: 'Clases en grupo (3/4 personas)',
    title: 'Clases 3 / 4 personas',
    meta: 'Atención directa · Todos los niveles',
    icon: 'grupos',
    description:
      'Trabajamos siempre en grupos muy reducidos para que Hugo Valle pueda corregir postura, ritmo y ayudas de forma continua durante toda la sesión.',
    wide: true,
  },
  {
    id: 'campamentos',
    activityValue: 'Campamentos y más actividades',
    title: 'Campamentos y más actividades',
    meta: 'Periodos escolares · Jornadas ecuestres',
    icon: 'campamentos',
    description:
      'Actividades y campamentos pensados para disfrutar del mundo del caballo en grupo, combinando clases en pista, juegos y convivencia al aire libre.',
  },
  {
    id: 'conocimientos',
    activityValue: 'Conocimientos básicos y primeras enseñanzas',
    title: 'Conocimientos básicos y primeras enseñanzas',
    meta: 'Manejo pie a tierra · Cuidado del caballo',
    icon: 'conocimientos',
    description:
      'Aprender a cepillar, ensillar, embridar y comprender el comportamiento del caballo forma parte esencial de nuestra escuela desde el inicio.',
  },
  {
    id: 'paseos',
    activityValue: 'Paseo por el campo',
    title: 'Paseo por el campo',
    meta: 'Entorno natural de Brunete · Rutas guiadas',
    icon: 'paseos',
    description:
      'Salidas tranquilas por los caminos rurales cercanos a Brunete para desconectar, disfrutar del paisaje y practicar lo aprendido fuera de pista.',
    wide: true,
  },
];

export function DisciplinesSection({
  onSelectActivity,
}: {
  onSelectActivity: (activity: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>('iniciacion');
  const active = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0];

  const handleChoose = (activityName: string) => {
    onSelectActivity(activityName);
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Disciplines section */}
      <section id="disciplinas" className="py-16 sm:py-20 border-b border-gold/25">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-gold mb-2">
                Programa formativo · Escuela de Equitación
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-burgundy">
                Disciplinas adaptadas a tu nivel
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
              Selecciona cada disciplina para conocer cómo estructuramos las clases para niños y
              adultos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left column: Poster-style discipline rows */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-gold/30 border border-gold/35 bg-white">
              {DISCIPLINES.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left p-6 flex items-center gap-5 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-burgundy text-cream'
                        : 'bg-white text-ink hover:bg-parchment/70'
                    }`}
                  >
                    <div
                      className={`shrink-0 ${
                        isSelected ? 'text-gold-soft' : 'text-burgundy'
                      }`}
                    >
                      <DisciplineIcon type={item.icon} className="w-12 h-9" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs font-medium mb-1 tabular-nums ${
                          isSelected ? 'text-gold-soft' : 'text-ink-muted'
                        }`}
                      >
                        {item.number}. {item.audience}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right column: Selected discipline detail panel */}
            <div className="lg:col-span-7 border border-gold/35 bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-gold/25">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-ink-muted">
                    <span>{active.number}. Disciplina</span>
                    <span aria-hidden="true">·</span>
                    <span>{active.format}</span>
                  </div>
                  <div className="text-burgundy">
                    <DisciplineIcon type={active.icon} className="w-12 h-9" />
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-burgundy mt-6">
                  {active.title}
                </h3>
                <p className="mt-1 font-display italic text-lg text-ink-muted">
                  {active.subtitle}
                </p>

                <p className="mt-5 text-base text-ink leading-relaxed">{active.summary}</p>

                <ul className="mt-6 space-y-3 border-t border-gold/20 pt-5">
                  {active.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-ink-muted"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-gold/25 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm text-ink-muted">{active.audience}</span>
                <button
                  type="button"
                  onClick={() => handleChoose(active.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-cream bg-burgundy hover:bg-burgundy-dark transition-colors duration-150 rounded-md whitespace-nowrap shrink-0"
                >
                  <span>Consultar sobre {active.title.toLowerCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & School Pillars (Asymmetric Bento Grid) */}
      <section id="servicios" className="py-16 sm:py-20 border-b border-gold/25 bg-parchment/45">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-gold mb-2">
              Formación integral y vida en el campo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-burgundy">
              Mucho más que subir a la montura
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Además de las clases técnicas en pista, cuidamos cada detalle de la experiencia
              ecuestre: grupos pequeños, trato diario con el caballo y salidas al entorno de
              Brunete.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className={`border border-gold/35 bg-white p-7 flex flex-col justify-between transition-colors duration-150 hover:border-burgundy/50 ${
                  service.wide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="text-xs font-medium text-ink-muted">{service.meta}</span>
                    <div className="text-burgundy shrink-0">
                      <DisciplineIcon type={service.icon} className="w-11 h-8" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-burgundy">{service.title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20">
                  <button
                    type="button"
                    onClick={() => handleChoose(service.activityValue)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-burgundy-dark transition-colors whitespace-nowrap"
                  >
                    <span>Solicitar plaza o información</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
