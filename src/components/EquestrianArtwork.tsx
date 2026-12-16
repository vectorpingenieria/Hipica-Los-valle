import React from 'react';

export function LosValleCrest({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblema Escuela de Equitación Los Valle"
    >
      {/* Horseshoe outer silhouette */}
      <path
        d="M33 88C21 76 16 58 21 40C26 22 42 12 60 12C78 12 94 22 99 40C104 58 99 76 87 88L78 81C87 72 91 57 87 43C83 29 72 22 60 22C48 22 37 29 33 43C29 57 33 72 42 81L33 88Z"
        fill="#6B1D28"
      />
      {/* Horseshoe nail holes */}
      <circle cx="28" cy="54" r="2" fill="#FAF7F2" />
      <circle cx="31" cy="40" r="2" fill="#FAF7F2" />
      <circle cx="39" cy="28" r="2" fill="#FAF7F2" />
      <circle cx="92" cy="54" r="2" fill="#FAF7F2" />
      <circle cx="89" cy="40" r="2" fill="#FAF7F2" />
      <circle cx="81" cy="28" r="2" fill="#FAF7F2" />

      {/* Horse head silhouette inside horseshoe */}
      <path
        d="M66 30C61 30 56 34 52 39L44 49C42 51 42 54 44 55C46 56 49 55 52 53L57 49C57 54 55 60 52 66H68C69 57 72 48 75 40C77 35 73 30 66 30Z"
        fill="#6B1D28"
      />
      {/* Mane lines */}
      <path
        d="M68 33C73 37 75 43 73 50M70 39C74 44 75 51 72 58"
        stroke="#B88B4A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Monogram HV */}
      <text
        x="60"
        y="83"
        textAnchor="middle"
        fill="#6B1D28"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="1"
      >
        HV
      </text>

      {/* Gold underline & LOS VALLE */}
      <line x1="24" y1="95" x2="96" y2="95" stroke="#B88B4A" strokeWidth="1.5" />
      <text
        x="60"
        y="110"
        textAnchor="middle"
        fill="#6B1D28"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="700"
        fontSize="12"
        letterSpacing="2.2"
      >
        LOS VALLE
      </text>
    </svg>
  );
}

export type PosterIconType =
  | 'iniciacion'
  | 'doma'
  | 'salto'
  | 'grupos'
  | 'campamentos'
  | 'conocimientos'
  | 'paseos';

export function DisciplineIcon({
  type,
  className = 'w-9 h-9',
}: {
  type: PosterIconType;
  className?: string;
}) {
  switch (type) {
    case 'iniciacion':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          {/* Instructor standing on right guiding rider */}
          <circle cx="48" cy="14" r="3.5" fill="currentColor" />
          <path
            d="M48 18V32M48 22L41 25M48 32L45 43M48 32L51 43"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Horse & young rider */}
          <path
            d="M12 31C12 25 18 22 25 22H31L36 16L39 18L36 25C36 29 34 33 32 35L34 43H30L28 34H18L15 43H11L13 33L10 35L8 32L12 31Z"
            fill="currentColor"
          />
          <circle cx="24" cy="13" r="3" fill="currentColor" />
          <path
            d="M24 16L22 24L27 28"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M37 20L41 24" stroke="#B88B4A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'doma':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          {/* Dressage horse in collection + rider with top hat/helmet */}
          <path
            d="M12 29C14 23 20 21 27 21H34L39 13C41 11 44 12 45 15L42 23C42 27 40 31 38 34L44 43H39L34 34H23L18 43H13L17 33C14 33 11 32 12 29Z"
            fill="currentColor"
          />
          <circle cx="29" cy="11" r="3" fill="currentColor" />
          <path
            d="M29 14L28 23L33 27"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M10 38H54" stroke="#B88B4A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'salto':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          {/* Show jumping obstacle */}
          <path d="M36 42V29M50 42V29" stroke="#B88B4A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M33 34H53M33 39H53" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Horse clearing jump */}
          <path
            d="M14 27C16 20 22 17 30 16L38 11L42 13L38 20L46 25L43 28L35 23H26L18 32L14 29L18 24C16 25 14 26 14 27Z"
            fill="currentColor"
          />
          <circle cx="27" cy="9" r="3" fill="currentColor" />
          <path
            d="M27 12L31 19L35 22"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'grupos':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="17" r="5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32" cy="14" r="5.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="44" cy="17" r="5" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M11 35C11 29.5 15 26 20 26C25 26 29 29.5 29 35"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M22 36C22 29.5 26.5 25 32 25C37.5 25 42 29.5 42 36"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M35 35C35 29.5 39 26 44 26C49 26 53 29.5 53 35"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'campamentos':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 29C14 23 19 21 25 21H31L35 15L38 17L35 24V33L37 41H33L30 33H20L17 41H13L15 32L11 34L9 31L12 29Z"
            fill="currentColor"
          />
          <circle cx="48" cy="14" r="3.5" fill="currentColor" />
          <path
            d="M48 18L46 27L42 35M46 27L52 34M48 20L53 24M48 20L43 23"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'conocimientos':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          {/* Lunging circle & whip motif from flyer */}
          <ellipse cx="26" cy="25" rx="14" ry="8" stroke="currentColor" strokeWidth="2.2" />
          <ellipse cx="26" cy="25" rx="9" ry="4.5" stroke="#B88B4A" strokeWidth="1.5" />
          <path
            d="M46 39V16C46 12 50 10 53 12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'paseos':
      return (
        <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
          {/* Countryside hills, path, and pine trees from flyer */}
          <path d="M8 34C18 24 28 24 38 30C45 34 52 32 56 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12 40C24 34 36 35 54 39" stroke="#B88B4A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M44 26L48 16L52 26H44Z" fill="currentColor" />
          <path d="M35 25L38 18L41 25H35Z" fill="currentColor" />
          <circle cx="19" cy="15" r="3.5" stroke="#B88B4A" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function HeroTwinPanels() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:h-full items-stretch">
      {/* Left poster frame: Para los más pequeños */}
      <div className="flex flex-col border border-gold/40 bg-white overflow-hidden">
        <div className="relative flex-1 min-h-[260px] bg-gradient-to-b from-[#EDE6D8] via-[#F7F2E9] to-[#E9DFCE] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Iniciación infantil</span>
            <span className="text-burgundy font-medium">Desde 4 años</span>
          </div>

          <svg
            viewBox="0 0 240 220"
            fill="none"
            className="w-full h-48 my-auto"
            aria-label="Ilustración ecuestre para los más pequeños"
          >
            {/* Warm sunlit arch */}
            <circle cx="120" cy="110" r="82" fill="#FAF7F2" stroke="#B88B4A" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="158" cy="58" r="18" fill="#D4B483" fillOpacity="0.35" />
            {/* Meadow horizon */}
            <path d="M22 178C65 162 175 162 218 178" stroke="#B88B4A" strokeWidth="1.4" />
            {/* Pony & young rider */}
            <path
              d="M78 144C78 122 95 112 118 112H134L147 92C151 87 158 88 161 93L167 104C168 107 166 111 162 111L152 109L147 125C147 136 144 146 140 154L146 175H136L131 153H104L97 175H88L93 151C86 155 77 162 72 170C70 158 73 149 78 144Z"
              fill="#6B1D28"
            />
            {/* Saddle & bridle details */}
            <path d="M108 112C116 119 128 119 135 112" stroke="#D4B483" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M150 94L162 106M149 107L132 108" stroke="#D4B483" strokeWidth="1.6" strokeLinecap="round" />
            {/* Young rider */}
            <circle cx="121" cy="74" r="9" fill="#26181A" />
            <path d="M112 73C113 65 129 65 130 73H112Z" fill="#6B1D28" />
            <path d="M121 83L118 106L127 118" stroke="#26181A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 90L135 103" stroke="#26181A" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <p className="text-xs text-ink-muted leading-relaxed">
            Primeros pasos con confianza, equilibrio y trato cercano hacia el caballo.
          </p>
        </div>
        <div className="bg-burgundy px-4 py-3 text-center border-t-2 border-gold">
          <span className="font-display text-sm sm:text-base font-semibold tracking-wider text-cream uppercase">
            Para los más pequeños
          </span>
        </div>
      </div>

      {/* Right poster frame: Y también para adultos */}
      <div className="flex flex-col border border-gold/40 bg-white overflow-hidden">
        <div className="relative flex-1 min-h-[260px] bg-gradient-to-b from-[#EDE6D8] via-[#F7F2E9] to-[#E9DFCE] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Doma y salto</span>
            <span className="text-burgundy font-medium">Todos los niveles</span>
          </div>

          <svg
            viewBox="0 0 240 220"
            fill="none"
            className="w-full h-48 my-auto"
            aria-label="Ilustración ecuestre de salto para adultos"
          >
            <circle cx="120" cy="110" r="82" fill="#FAF7F2" stroke="#B88B4A" strokeWidth="1" strokeDasharray="3 3" />
            {/* Show-jumping fence */}
            <path d="M132 180V136M178 180V136" stroke="#B88B4A" strokeWidth="3" strokeLinecap="round" />
            <path d="M124 146H186M124 160H186M124 174H186" stroke="#6B1D28" strokeWidth="3" strokeLinecap="round" />
            {/* Jumping horse */}
            <path
              d="M52 138C60 116 80 104 108 100L134 78C141 72 150 75 153 82L158 95L146 98L135 90L128 106L156 122L147 132L118 118H96L74 152L63 146L76 125C68 128 60 133 52 138Z"
              fill="#6B1D28"
            />
            {/* Rider in jumping position */}
            <circle cx="107" cy="64" r="8.5" fill="#26181A" />
            <path d="M98 63C100 55 115 55 116 63H98Z" fill="#26181A" />
            <path d="M107 73L118 93L128 103" stroke="#26181A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M113 82L134 89" stroke="#26181A" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M134 89L148 86" stroke="#D4B483" strokeWidth="1.6" strokeLinecap="round" />
          </svg>

          <p className="text-xs text-ink-muted leading-relaxed">
            Técnica en pista, doma clásica, salto de obstáculos y rutas por el entorno rural.
          </p>
        </div>
        <div className="bg-burgundy px-4 py-3 text-center border-t-2 border-gold">
          <span className="font-display text-sm sm:text-base font-semibold tracking-wider text-cream uppercase">
            Y también para adultos
          </span>
        </div>
      </div>
    </div>
  );
}
