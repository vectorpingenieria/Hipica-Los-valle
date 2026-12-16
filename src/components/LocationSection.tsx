import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, ExternalLink } from 'lucide-react';

interface RouteOption {
  id: 'madrid' | 'brunete' | 'villanueva';
  label: string;
  originTitle: string;
  duration: string;
  steps: string[];
}

const ROUTES: RouteOption[] = [
  {
    id: 'madrid',
    label: 'Desde Madrid (M-501)',
    originTitle: 'Acceso desde Madrid por la M-501 (Autovía de los Pantanos)',
    duration: '25–30 min aprox.',
    steps: [
      'Toma la M-501 dirección San Martín de Valdeiglesias / Brunete.',
      'Enlaza con la carretera M-600 en dirección Brunete / Villanueva de la Cañada.',
      'Continúa hasta el punto kilométrico 39,3 de la M-600.',
      'Gira hacia el Carril de Carboneros: encontrarás la hípica a solo 100 metros de la carretera.',
    ],
  },
  {
    id: 'brunete',
    label: 'Desde Brunete centro',
    originTitle: 'Acceso desde el casco urbano de Brunete',
    duration: '5 min aprox.',
    steps: [
      'Sal del centro de Brunete incorporándote a la carretera M-600.',
      'Avanza por la M-600 hasta alcanzar el Km. 39,3.',
      'Desvíate por el Carril de Carboneros; a 100 metros llegarás a nuestras instalaciones.',
    ],
  },
  {
    id: 'villanueva',
    label: 'Desde Villanueva (M-600)',
    originTitle: 'Acceso desde Villanueva de la Cañada / El Escorial',
    duration: '10 min aprox.',
    steps: [
      'Circula por la carretera M-600 en dirección sur hacia Brunete.',
      'Al llegar al kilómetro 39,3, toma el desvío al Carril de Carboneros.',
      'Recorre 100 metros por el carril hasta llegar a Hípica Los Valle.',
    ],
  },
];

const FULL_ADDRESS = 'Carril de Carboneros (a 100m. de la M-600, Km. 39,3), Brunete, Madrid';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Carril+de+Carboneros+Brunete+Madrid';
const APPLE_MAPS_URL = 'https://maps.apple.com/?q=Carril+de+Carboneros+Brunete+Madrid';

export function LocationSection() {
  const [selectedRoute, setSelectedRoute] = useState<RouteOption['id']>('madrid');
  const [copied, setCopied] = useState(false);

  const activeRoute = ROUTES.find((r) => r.id === selectedRoute) ?? ROUTES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FULL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="ubicacion" className="py-16 sm:py-20 border-b border-gold/25">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-gold mb-2">Ubicación · Brunete, Madrid</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-burgundy">
              Dónde estamos y cómo llegar
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
            Situados en plena naturaleza junto a Brunete, con acceso cómodo y directo a 100 metros
            de la carretera M-600.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Schematic Access Map */}
          <div className="lg:col-span-7 border border-gold/35 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gold/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-burgundy">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Plano de acceso · M-600, Km. 39,3</span>
              </div>
              <span className="text-xs text-ink-muted tabular-nums">
                A 100 m de la carretera
              </span>
            </div>

            {/* Interactive SVG Schematic Map */}
            <div className="my-6 bg-cream border border-gold/30 p-4 overflow-hidden">
              <svg
                viewBox="0 0 640 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                role="img"
                aria-label="Mapa esquemático de acceso a Hípica Los Valle por la M-600 Km 39,3 y Carril de Carboneros en Brunete"
              >
                {/* Rural grid background */}
                <rect width="640" height="320" fill="#FAF7F2" />
                <path
                  d="M0 80H640M0 160H640M0 240H640M160 0V320M320 0V320M480 0V320"
                  stroke="#E5DDD0"
                  strokeWidth="1"
                />

                {/* Natural green pasture zones */}
                <path
                  d="M360 120C420 95 540 100 610 140C620 200 580 280 490 290C410 295 350 230 360 120Z"
                  fill="#EDE6D8"
                  stroke="#D4B483"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* M-501 Highway (bottom-left to center-bottom) */}
                <path
                  d="M40 285C160 275 260 265 370 285"
                  stroke={selectedRoute === 'madrid' ? '#6B1D28' : '#C8B9A6'}
                  strokeWidth={selectedRoute === 'madrid' ? '6' : '4'}
                  strokeLinecap="round"
                />
                <text x="68" y="268" fill="#5C494B" fontSize="12" fontWeight="600">
                  M-501 · Desde Madrid
                </text>

                {/* M-600 Road (North-South spine) */}
                <path
                  d="M275 24C270 110 265 190 260 300"
                  stroke={selectedRoute === 'villanueva' || selectedRoute === 'madrid' ? '#6B1D28' : '#9B897B'}
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M275 24C270 110 265 190 260 300"
                  stroke="#FAF7F2"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <text x="155" y="42" fill="#26181A" fontSize="12" fontWeight="600">
                  M-600 (Norte · Villanueva)
                </text>
                <text x="285" y="255" fill="#26181A" fontSize="12" fontWeight="600">
                  M-600 · Km. 39,3
                </text>

                {/* Brunete Town center marker */}
                <circle
                  cx="135"
                  cy="170"
                  r="10"
                  fill={selectedRoute === 'brunete' ? '#6B1D28' : '#B88B4A'}
                />
                <path
                  d="M145 170H266"
                  stroke={selectedRoute === 'brunete' ? '#6B1D28' : '#C8B9A6'}
                  strokeWidth={selectedRoute === 'brunete' ? '5' : '3'}
                  strokeDasharray={selectedRoute === 'brunete' ? undefined : '4 4'}
                />
                <text x="68" y="148" fill="#26181A" fontSize="13" fontWeight="700">
                  Brunete centro
                </text>

                {/* Junction at M-600 Km 39.3 */}
                <circle cx="268" cy="170" r="6" fill="#B88B4A" stroke="#FAF7F2" strokeWidth="2" />

                {/* Carril de Carboneros (100m east from M-600) */}
                <path
                  d="M268 170L455 152"
                  stroke="#6B1D28"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <text x="305" y="146" fill="#6B1D28" fontSize="12" fontWeight="700">
                  Carril de Carboneros (100 m)
                </text>

                {/* Hípica Los Valle Destination Pin */}
                <g transform="translate(455, 152)">
                  <circle cx="0" cy="0" r="24" fill="#6B1D28" fillOpacity="0.14" />
                  <circle cx="0" cy="0" r="11" fill="#6B1D28" stroke="#FAF7F2" strokeWidth="3" />
                  <rect
                    x="-74"
                    y="18"
                    width="148"
                    height="40"
                    rx="4"
                    fill="#6B1D28"
                    stroke="#B88B4A"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="36"
                    textAnchor="middle"
                    fill="#FAF7F2"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontWeight="700"
                    fontSize="14"
                  >
                    HÍPICA LOS VALLE
                  </text>
                  <text
                    x="0"
                    y="51"
                    textAnchor="middle"
                    fill="#D4B483"
                    fontSize="10"
                    fontWeight="500"
                  >
                    Escuela de Equitación
                  </text>
                </g>
              </svg>
            </div>

            {/* Action buttons for GPS & Copy */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-cream bg-burgundy hover:bg-burgundy-dark rounded-md transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href={APPLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-burgundy border border-gold/50 hover:border-burgundy bg-cream/60 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Apple Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-burgundy border border-gold/40 bg-white rounded-md transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span className="text-emerald-800">Dirección copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar dirección</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Address + Route Selector */}
          <div className="lg:col-span-5 border border-gold/35 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-burgundy">Dirección exacta</h3>
              <p className="mt-2 text-base font-medium text-ink">Brunete (Madrid)</p>
              <p className="mt-1 text-sm sm:text-base text-ink-muted leading-relaxed">
                Carril de Carboneros, a 100 m de la carretera M-600, Km. 39,3.
              </p>

              {/* Segmented Route Filter */}
              <div className="mt-7 pt-6 border-t border-gold/25">
                <p className="text-xs font-medium text-ink-muted mb-3">
                  Selecciona tu punto de salida:
                </p>
                <div className="flex flex-wrap gap-1.5 p-1 bg-parchment rounded-md">
                  {ROUTES.map((route) => {
                    const active = route.id === selectedRoute;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => setSelectedRoute(route.id)}
                        className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-burgundy text-cream'
                            : 'text-ink-muted hover:text-burgundy'
                        }`}
                      >
                        {route.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-3">
                  <span className="font-semibold text-burgundy">{activeRoute.originTitle}</span>
                  <span className="tabular-nums shrink-0">{activeRoute.duration}</span>
                </div>
                <ol className="space-y-3">
                  {activeRoute.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed"
                    >
                      <span className="font-display font-bold text-burgundy tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pt-5 border-t border-gold/25 text-xs text-ink-muted leading-relaxed">
              ¿Tienes dudas para encontrar el desvío? Llama o escribe por WhatsApp a Hugo Valle al{' '}
              <a href="tel:+34645565700" className="font-semibold text-burgundy underline">
                645 565 700
              </a>
              .
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
