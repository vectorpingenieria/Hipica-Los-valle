import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#disciplinas', label: 'Disciplinas' },
    { href: '#servicios', label: 'Servicios' },
    { href: '#ubicacion', label: 'Ubicación' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-gold/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand title */}
        <a
          href="#inicio"
          className="font-display text-2xl font-bold tracking-tight text-burgundy whitespace-nowrap shrink-0"
        >
          Hípica Los Valle
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-burgundy transition-colors duration-150 border-b border-transparent hover:border-gold py-0.5 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-cream bg-burgundy hover:bg-burgundy-dark transition-colors duration-150 rounded-md whitespace-nowrap shrink-0"
          >
            Solicitar clase
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-gold/40 text-burgundy hover:bg-parchment transition-colors"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gold/25 bg-cream px-6 py-4 flex flex-col gap-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium text-ink hover:text-burgundy border-b border-gold/15"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-cream bg-burgundy hover:bg-burgundy-dark rounded-md"
          >
            Solicitar clase
          </a>
        </div>
      )}
    </header>
  );
}
