import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';

const PORT = Number(process.env.PORT || 3000);
const TARGET_EMAIL = process.env.CONTACT_TO_EMAIL || 'hipicalosvalle@gmail.com';

interface ContactPayload {
  nombre: string;
  telefono: string;
  email: string;
  actividad: string;
  nivel: string;
  mensaje: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function validateContactPayload(body: unknown): { valid: true; data: ContactPayload } | { valid: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Datos de formulario no válidos.' };
  }
  const raw = body as Record<string, unknown>;
  const nombre = String(raw.nombre ?? '').trim();
  const telefono = String(raw.telefono ?? '').trim();
  const email = String(raw.email ?? '').trim();
  const actividad = String(raw.actividad ?? '').trim();
  const nivel = String(raw.nivel ?? '').trim();
  const mensaje = String(raw.mensaje ?? '').trim();

  if (nombre.length < 2) {
    return { valid: false, error: 'Introduce tu nombre completo.' };
  }
  if (telefono.replace(/\D/g, '').length < 9) {
    return { valid: false, error: 'Introduce un teléfono de contacto válido.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Introduce un correo electrónico válido.' };
  }
  if (mensaje.length < 5) {
    return { valid: false, error: 'Cuéntanos brevemente tu consulta o disponibilidad.' };
  }

  return {
    valid: true,
    data: {
      nombre: nombre.slice(0, 120),
      telefono: telefono.slice(0, 40),
      email: email.slice(0, 140),
      actividad: (actividad || 'Información general').slice(0, 100),
      nivel: (nivel || 'Sin especificar').slice(0, 100),
      mensaje: mensaje.slice(0, 2000),
    },
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'hipica-los-valle' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const validation = validateContactPayload(req.body);
    if (!validation.valid) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const { nombre, telefono, email, actividad, nivel, mensaje } = validation.data;

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpHost =
      process.env.SMTP_HOST?.trim() || (smtpUser?.endsWith('@gmail.com') ? 'smtp.gmail.com' : '');
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    if (!smtpHost || !smtpUser || !smtpPass) {
      res.status(200).json({
        ok: false,
        fallback: 'formsubmit',
        message: 'Servidor SMTP no configurado; usando entrega directa FormSubmit.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const plainText = [
        'Nueva solicitud de información — Hípica Los Valle (Web)',
        '--------------------------------------------------------',
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Correo electrónico: ${email}`,
        `Actividad: ${actividad}`,
        `Edad / Nivel: ${nivel}`,
        '',
        'Mensaje:',
        mensaje,
      ].join('\n');

      const htmlBody = `
        <div style="font-family: Georgia, serif; background-color: #faf7f2; padding: 24px; color: #26181a;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #d4b483; padding: 28px;">
            <h2 style="margin: 0 0 8px 0; color: #6b1d28; font-size: 22px;">
              Nueva consulta desde la web — Hípica Los Valle
            </h2>
            <p style="margin: 0 0 20px 0; font-size: 14px; color: #5c494b;">
              Escuela de Equitación · Brunete
            </p>
            <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold; width: 150px;">Nombre:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(nombre)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Teléfono:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(telefono)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(email)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Actividad:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(actividad)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: bold;">Edad / Nivel:</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(nivel)}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
              <strong>Mensaje:</strong>
              <p style="margin-top: 6px; white-space: pre-wrap;">${escapeHtml(mensaje)}</p>
            </div>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Web Hípica Los Valle" <${smtpUser}>`,
        to: TARGET_EMAIL,
        replyTo: email,
        subject: `[Web Hípica Los Valle] ${actividad} — ${nombre}`,
        text: plainText,
        html: htmlBody,
      });

      res.json({ ok: true, method: 'smtp' });
    } catch (error) {
      console.error('Error sending SMTP email:', error);
      res.status(502).json({
        ok: false,
        fallback: 'formsubmit',
        error: 'No se pudo enviar mediante SMTP en el servidor.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hípica Los Valle server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
