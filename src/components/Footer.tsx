import React from 'react';
import { Phone, Instagram, MapPin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-burgundy text-cream border-t-2 border-gold">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-cream/20">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-cream">
              Escuela de Equitación Los Valle
            </p>
            <p className="mt-1 text-sm text-cream/80">
              Clases adaptadas a todos los niveles · Brunete, Madrid
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-cream/90">
            <a
              href="tel:+34645565700"
              className="inline-flex items-center gap-2 hover:text-gold-soft transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-gold-soft" />
              <span>645 565 700</span>
            </a>

            <a
              href="https://www.instagram.com/hipicalosvalle/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-gold-soft transition-colors"
            >
              <Instagram className="w-4 h-4 text-gold-soft" />
              <span>HípicaLosValle</span>
            </a>

            <a
              href="mailto:hipicalosvalle@gmail.com"
              className="inline-flex items-center gap-2 hover:text-gold-soft transition-colors"
            >
              <Mail className="w-4 h-4 text-gold-soft" />
              <span>hipicalosvalle@gmail.com</span>
            </a>

            <a
              href="#ubicacion"
              className="inline-flex items-center gap-2 hover:text-gold-soft transition-colors"
            >
              <MapPin className="w-4 h-4 text-gold-soft" />
              <span>Brunete</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-cream/75">
          <p>
            Carril de Carboneros, a 100 m. de la M-600, Km. 39,3 · Brunete (Madrid)
          </p>
          <p>© {new Date().getFullYear()} Hípica Los Valle. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
