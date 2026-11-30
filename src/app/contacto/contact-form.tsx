'use client'

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { enviarMensajeContacto } from './actions';
import { useTheme } from '@/components/theme';

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

const genericError = 'No pudimos enviar el mensaje. Intentá nuevamente más tarde.';

export default function ContactForm({ siteKey, action }: { siteKey: string; action: string }) {
  const theme = useTheme();
  const submitting = useRef(false);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [verification, setVerification] = useState<{ token: string; theme: 'light' | 'dark' } | null>(null);
  const token = verification?.theme === theme ? verification.token : '';
  const clearToken = () => setVerification(null);
  const [widgetError, setWidgetError] = useState(false);

  useEffect(() => {
    if (!siteKey || !action || scriptReady) return;
    const timeout = window.setTimeout(() => setWidgetError(true), 15000);
    return () => window.clearTimeout(timeout);
  }, [siteKey, action, scriptReady]);

  useEffect(() => {
    if (!scriptReady || !widget.current || !window.turnstile || !siteKey || !action) return;
    let active = true;
    try {
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: siteKey, action, theme, size: 'flexible',
        'response-field': false,
        callback: (value: string) => { if (active) { setVerification({ token: value, theme }); setWidgetError(false); } },
        'expired-callback': () => { if (active) setVerification(null); },
        'error-callback': () => { if (active) { setVerification(null); setWidgetError(true); } },
        'timeout-callback': () => { if (active) { setVerification(null); setWidgetError(true); } },
      });
    } catch { window.setTimeout(() => { if (active) setWidgetError(true); }, 0); }
    return () => {
      active = false;
      setVerification(null);
      if (widgetId.current !== null) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [scriptReady, siteKey, action, theme]);
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (!token) {
      setStatus({ type: 'error', message: 'Completá la verificación de seguridad.' });
      return;
    }
    submitting.current = true;
    setIsPending(true);
    setStatus({ type: null, message: '' });
    const form = event.currentTarget;
    try {
      const formData = new FormData(form);
      formData.set('cf-turnstile-response', token);
      const result = await enviarMensajeContacto(formData);
      if ('success' in result && result.success === true) {
        setStatus({ type: 'success', message: '¡Mensaje aceptado para envío! Te responderemos a la brevedad.' });
        form.reset();
      } else {
        setStatus({ type: 'error', message: genericError });
      }
    } catch {
      setStatus({ type: 'error', message: genericError });
    } finally {
      clearToken();
      try {
        if (widgetId.current !== null) window.turnstile?.reset(widgetId.current);
      } catch { setWidgetError(true); }
      submitting.current = false;
      setIsPending(false);
    }
  }

  return (
    <section id="contacto" className="yd-contact yd-contact-embedded" aria-labelledby="contact-title">
      <div className="yd-shell yd-contact-shell">
        <div className="yd-section-label"><span>Contacto</span><span aria-hidden="true" /></div>
        <div className="yd-contact-layout">
          <section className="yd-contact-intro" aria-labelledby="contact-title">
            <p className="yd-kicker">San Juan, Argentina</p>
            <h2 id="contact-title">Hablemos<span>.</span><br />De tu proyecto.</h2>
            <p>¿Tenés una idea, un proceso que querés mejorar o un negocio que necesita nuevas herramientas? Contanos qué tenés en mente.</p>
            <div className="yd-contact-details">
              <p className="yd-kicker">Correo directo</p>
              <a href="mailto:contacto@yuyodev.com.ar">contacto@yuyodev.com.ar <span aria-hidden="true">↗</span></a>
            </div>
          </section>
          <section className="yd-contact-panel" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title">Contanos qué necesitás.</h3>
            <form onSubmit={handleSubmit} aria-busy={isPending} className="yd-contact-form">
              <div className="sr-only">
                <label htmlFor="website">Dejá este campo vacío (protección antispam)</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" maxLength={200} />
              </div>
              <div>
                <label htmlFor="name" className="yd-field-label">Nombre completo</label>
                <input type="text" id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="yd-field" placeholder="Ej: Juan Pérez" />
              </div>
              <div>
                <label htmlFor="email" className="yd-field-label">Correo electrónico</label>
                <input type="email" id="email" name="email" required maxLength={254} autoComplete="email" className="yd-field" placeholder="juan@empresa.com" />
              </div>
              <div>
                <label htmlFor="message" className="yd-field-label">Mensaje o idea del proyecto</label>
                <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={5} className="yd-field" placeholder="Contame un poco sobre lo que necesitás..."></textarea>
              </div>

              {siteKey && action && (
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                  onReady={() => setScriptReady(true)} onError={() => setWidgetError(true)} />
              )}
              <div ref={widget} className="min-h-16" />
              <p role="status" className="yd-verification-status">
                {!siteKey || !action || widgetError
                  ? 'Verificación de seguridad no disponible. Recargá la página para reintentar.'
                  : token ? 'Verificación completada.' : 'Completá la verificación de seguridad para enviar.'}
              </p>
              <noscript>Necesitás JavaScript para verificar y enviar el formulario.</noscript>
              {/* Mensajes de Feedback */}
              <div role="status" aria-live="polite" aria-atomic="true">
              {status.type === 'success' && (
                <div className="yd-feedback yd-feedback-success">
                  {status.message}
                </div>
              )}
              {status.type === 'error' && (
                <div className="yd-feedback yd-feedback-error">
                  {status.message}
                </div>
              )}

              </div>

              <button
                type="submit"
                disabled={isPending || !token || widgetError}
                className="yd-button yd-contact-submit"
              >
                {isPending ? 'Enviando...' : 'Enviar mensaje'} <span aria-hidden="true">↗</span>
              </button>
            </form>
          </section>
        </div>
      </div>
    </section>
  );
}