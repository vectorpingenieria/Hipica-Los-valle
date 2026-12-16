import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';

const ACTIVITY_OPTIONS = [
  'Iniciación y primeros pasos',
  'Doma clásica',
  'Salto',
  'Clases en grupo (3/4 personas)',
  'Campamentos y más actividades',
  'Conocimientos básicos y primeras enseñanzas',
  'Paseo por el campo',
  'Información general',
];

const LEVEL_OPTIONS = [
  'Niño/a sin experiencia previa',
  'Niño/a con experiencia previa',
  'Adulto · Iniciación',
  'Adulto · Nivel medio o avanzado',
];

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection({ selectedActivity }: { selectedActivity: string }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [actividad, setActividad] = useState(selectedActivity || ACTIVITY_OPTIONS[0]);
  const [nivel, setNivel] = useState(LEVEL_OPTIONS[0]);
  const [mensaje, setMensaje] = useState('');

  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [deliveryMethod, setDeliveryMethod] = useState<'smtp' | 'formsubmit' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (selectedActivity) {
      setActividad(selectedActivity);
    }
  }, [selectedActivity]);

  const validateClient = (): string | null => {
    if (nombre.trim().length < 2) {
      return 'Por favor, indica tu nombre y apellidos.';
    }
    if (telefono.replace(/\D/g, '').length < 9) {
      return 'Introduce un número de teléfono válido para poder llamarte o escribirte.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Introduce un correo electrónico válido.';
    }
    if (mensaje.trim().length < 5) {
      return 'Cuéntanos brevemente qué día o horario prefieres o tu consulta.';
    }
    return null;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Consulta Hípica Los Valle: ${actividad} - ${nombre}`);
    const body = encodeURIComponent(
      [
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Email: ${email}`,
        `Actividad de interés: ${actividad}`,
        `Edad / Nivel: ${nivel}`,
        '',
        `Mensaje:`,
        mensaje,
      ].join('\n')
    );
    return `mailto:hipicalosvalle@gmail.com?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hola Hugo, te escribo desde la web de Hípica Los Valle.\nNombre: ${nombre}\nActividad: ${actividad}\nNivel: ${nivel}\nEmail: ${email}\nConsulta: ${mensaje}`
    );
    return `https://wa.me/34645565700?text=${text}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validationError = validateClient();
    if (validationError) {
      setErrorMsg(validationError);
      setStatus('error');
      return;
    }

    setStatus('submitting');

    const payload = {
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      email: email.trim(),
      actividad,
      nivel,
      mensaje: mensaje.trim(),
    };

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        method?: 'smtp';
        fallback?: string;
        error?: string;
      };

      if (apiRes.ok && apiData.ok) {
        setDeliveryMethod('smtp');
        setStatus('success');
        return;
      }

      if (apiRes.status === 400 && apiData.error) {
        setErrorMsg(apiData.error);
        setStatus('error');
        return;
      }

      // Direct delivery to hipicalosvalle@gmail.com via FormSubmit AJAX endpoint
      const fsRes = await fetch('https://formsubmit.co/ajax/hipicalosvalle@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.nombre,
          phone: payload.telefono,
          email: payload.email,
          actividad: payload.actividad,
          nivel: payload.nivel,
          message: payload.mensaje,
          _subject: `Nueva consulta web Hípica Los Valle — ${payload.actividad}`,
          _replyto: payload.email,
          _template: 'table',
        }),
      });

      const fsData = (await fsRes.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };

      if (fsRes.ok && (fsData.success === 'true' || fsData.success === true)) {
        setDeliveryMethod('formsubmit');
        setStatus('success');
        return;
      }

      throw new Error(fsData.message || 'No se pudo completar el envío automático.');
    } catch {
      setErrorMsg(
        'No hemos podido completar el envío automático en este momento. Puedes enviar tu consulta al instante mediante WhatsApp o tu aplicación de correo usando los botones de abajo.'
      );
      setStatus('error');
    }
  };

  const resetForm = () => {
    setNombre('');
    setTelefono('');
    setEmail('');
    setMensaje('');
    setStatus('idle');
    setErrorMsg('');
    setDeliveryMethod(null);
  };

  return (
    <section id="contacto" className="py-16 sm:py-20 bg-parchment/45">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-gold mb-2">Contacto directo · Hugo Valle</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-burgundy">
            Escríbenos o reserva tu clase
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Envía este formulario y tu solicitud llegará directamente al correo de la hípica (
            <span className="font-medium text-ink">hipicalosvalle@gmail.com</span>). También
            atendemos por teléfono y WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Contact card matching the back of the flyer */}
          <aside className="lg:col-span-5 border border-gold/35 bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="pb-5 border-b border-gold/25">
                <p className="text-xs font-medium text-ink-muted">Responsable de la escuela</p>
                <h3 className="font-display text-3xl font-bold text-burgundy mt-1">Hugo Valle</h3>
              </div>

              <div className="divide-y divide-gold/25 mt-2">
                <a
                  href="tel:+34645565700"
                  className="py-4 flex items-center gap-4 group hover:bg-cream/60 -mx-2 px-2 transition-colors"
                >
                  <div className="w-10 h-10 rounded-md bg-parchment flex items-center justify-center text-burgundy shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">Teléfono y WhatsApp</p>
                    <p className="text-base font-semibold text-ink group-hover:text-burgundy tabular-nums">
                      645 565 700
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/hipicalosvalle/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center gap-4 group hover:bg-cream/60 -mx-2 px-2 transition-colors"
                >
                  <div className="w-10 h-10 rounded-md bg-parchment flex items-center justify-center text-burgundy shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">Instagram oficial</p>
                    <p className="text-base font-semibold text-ink group-hover:text-burgundy">
                      @HipicaLosValle
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:hipicalosvalle@gmail.com"
                  className="py-4 flex items-center gap-4 group hover:bg-cream/60 -mx-2 px-2 transition-colors"
                >
                  <div className="w-10 h-10 rounded-md bg-parchment flex items-center justify-center text-burgundy shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-ink-muted">Correo electrónico</p>
                    <p className="text-base font-semibold text-ink group-hover:text-burgundy truncate">
                      hipicalosvalle@gmail.com
                    </p>
                  </div>
                </a>

                <div className="py-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-parchment flex items-center justify-center text-burgundy shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">Ubicación</p>
                    <p className="text-base font-semibold text-ink">Brunete (Madrid)</p>
                    <p className="text-sm text-ink-muted leading-snug mt-0.5">
                      Carril de Carboneros, a 100 m. de la M-600, Km. 39,3
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gold/25 flex flex-wrap gap-3">
              <a
                href="https://wa.me/34645565700"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-burgundy border border-burgundy/40 hover:bg-burgundy hover:text-cream rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </aside>

          {/* Right column: Automated Contact Form */}
          <div className="lg:col-span-7 border border-gold/35 bg-white p-7 sm:p-8">
            {status === 'success' ? (
              <div className="h-full flex flex-col justify-center py-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-burgundy">
                      Consulta enviada correctamente
                    </h3>
                    <p className="mt-2 text-base text-ink leading-relaxed">
                      Hemos enviado tu mensaje a{' '}
                      <span className="font-semibold">hipicalosvalle@gmail.com</span> con los datos
                      de tu consulta sobre <span className="font-semibold">{actividad}</span>.
                    </p>
                    {deliveryMethod === 'formsubmit' && (
                      <p className="mt-3 text-xs text-ink-muted leading-relaxed bg-parchment/70 border border-gold/30 p-3 rounded">
                        Nota para el primer envío: si es la primera vez que se utiliza este
                        formulario web, Hugo deberá confirmar el enlace de activación automática que
                        llega a <span className="font-medium">hipicalosvalle@gmail.com</span>.
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 text-sm font-semibold text-cream bg-burgundy hover:bg-burgundy-dark rounded-md transition-colors"
                      >
                        Enviar otra consulta
                      </button>
                      <a
                        href={buildWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-burgundy border border-gold/50 hover:border-burgundy rounded-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>También por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Nombre y apellidos
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Laura García"
                      className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Teléfono
                    </label>
                    <input
                      id="contact-telefono"
                      type="tel"
                      required
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      placeholder="Ej. 600 123 456"
                      className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-nivel"
                      className="block text-sm font-medium text-ink mb-1.5"
                    >
                      Edad y nivel
                    </label>
                    <select
                      id="contact-nivel"
                      value={nivel}
                      onChange={(e) => setNivel(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors"
                    >
                      {LEVEL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-actividad"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    ¿En qué actividad estás interesado/a?
                  </label>
                  <select
                    id="contact-actividad"
                    value={actividad}
                    onChange={(e) => setActividad(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors"
                  >
                    {ACTIVITY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensaje"
                    className="block text-sm font-medium text-ink mb-1.5"
                  >
                    Mensaje o disponibilidad horaria
                  </label>
                  <textarea
                    id="contact-mensaje"
                    rows={4}
                    required
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Indícanos si buscas clase entre semana o fin de semana, edad del alumno o cualquier duda..."
                    className="w-full px-3.5 py-2.5 text-sm text-ink bg-cream/60 border border-gold/45 rounded-md focus:border-burgundy focus:bg-white transition-colors resize-y"
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50/90 p-4 rounded-md text-sm text-red-900 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                    {nombre.trim() && mensaje.trim() && (
                      <div className="flex flex-wrap gap-2.5 pl-6">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-burgundy text-cream rounded"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Enviar con tu app de correo</span>
                        </a>
                        <a
                          href={buildWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-burgundy text-burgundy bg-white rounded"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Enviar por WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-ink-muted">
                    Envío directo a <span className="font-medium">hipicalosvalle@gmail.com</span>
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-cream bg-burgundy hover:bg-burgundy-dark disabled:opacity-60 transition-colors duration-150 rounded-md whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'submitting' ? 'Enviando consulta...' : 'Enviar al correo de la hípica'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
