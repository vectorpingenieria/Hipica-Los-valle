import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { HeroTwinPanels, LosValleCrest } from './EquestrianArtwork';

export function HeroSection() {
  return (
    <section id="inicio" className="pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-gold/25">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Poster-inspired editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <LosValleCrest className="w-16 h-16 shrink-0" />
                <div className="text-sm text-ink-muted leading-snug">
                  <p className="font-medium text-burgundy">Escuela de Equitación Los Valle</p>
                  <p>Brunete, Madrid · Carril de Carboneros</p>
                </div>
              </div>

              <div className="border-t border-b border-gold/40 py-6 my-4">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight text-burgundy">
                  Con clases adaptadas{' '}
                  <span className="block italic font-medium text-ink mt-1">
                    a todos los niveles
                  </span>
                </h1>
              </div>

              <p className="mt-6 text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                Enseñanza ecuestre cercana y personalizada en Brunete con Hugo Valle. Desde los
                primeros pasos para los más pequeños hasta perfeccionamiento en doma clásica, salto
                y paseos por el campo en grupos reducidos de 3 a 4 personas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-cream bg-burgundy hover:bg-burgundy-dark transition-colors duration-150 rounded-md whitespace-nowrap shrink-0"
              >
                <span>Reservar clase o pedir información</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="tel:+34645565700"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-burgundy hover:text-burgundy-dark border border-gold/50 hover:border-burgundy/60 bg-white/70 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>645 565 700</span>
              </a>
            </div>
          </div>

          {/* Right column: Twin vertical panels inspired by the official poster */}
          <div className="lg:col-span-6">
            <HeroTwinPanels />
          </div>
        </div>

        {/* Full-width 4-column summary strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-gold/35 bg-white divide-y sm:divide-y-0 sm:divide-x divide-gold/25">
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-3xl font-bold text-burgundy tabular-nums">
              3 / 4 personas
            </p>
            <p className="mt-1 text-sm text-ink-muted">Grupos reducidos por clase</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-3xl font-bold text-burgundy tabular-nums">
              Niños y adultos
            </p>
            <p className="mt-1 text-sm text-ink-muted">Clases adaptadas a cada edad</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-3xl font-bold text-burgundy tabular-nums">
              M-600 · Km. 39,3
            </p>
            <p className="mt-1 text-sm text-ink-muted">A 100 m en Carril de Carboneros</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-3xl font-bold text-burgundy tabular-nums">
              Hugo Valle
            </p>
            <p className="mt-1 text-sm text-ink-muted">Dirección y enseñanza directa</p>
          </div>
        </div>
      </div>
    </section>
  );
}
