# Fase 13 — auditoría previa a publicación (parcial)

Base: src actualizado de fase 07 más los cuatro archivos del ZIP fase 12. No se ha inspeccionado el árbol de trabajo actual del equipo, ni el lockfile, next.config, Dockerfile, Caddyfile o variables reales. No se autoriza publicación todavía.

## Cambios
- Footer: enlaces horizontales con wrap en escritorio, dos columnas hasta 760px, menos márgenes, objetivos táctiles de 44px conservados. Sin cambiar el nombre o las animaciones.
- Accesibilidad: enlace de salto al contenido antes de la navegación en la raíz, destino main enfocable con tabindex=-1.
- Contacto, protección Turnstile, SMTP, temas, fotografías y controlador de movimiento intactos.

## Evidencia de esta revisión
- TypeScript transpileModule: sin diagnósticos sintácticos para page.tsx y Header.tsx; no equivale a typecheck.
- PostCSS parse: correcto.
- Node 22.16.0: 14/14 pruebas de contact.test.ts pasando, tras transpilar con TypeScript global. Sin red ni credenciales. No incluye nodemailer.test.ts porque Nodemailer no está instalado aquí.
- Revisión estática del servicio: validación estricta, escape HTML, honeypot, comprobación Siteverify success/hostname/action, timeout y rechazo de redirecciones, TLS obligatorio, protección replay y límites locales. Los límites son por proceso; no sustituyen un control perimetral. SMTP aceptado no implica entrega final.
- La interfaz solo habilita el botón con token y sin error; recrea el widget al cambiar de tema. Se requiere probar ese ciclo con el proveedor real antes de publicar.
- Inicialización de tema usa script inline; verificar CSP real y permisos de script/frame de Turnstile. No relajar CSP ni CSRF para resolver fallos.
- SEO: título, descripción, JSON-LD e imágenes con alt presentes; canonical, robots, sitemap y coherencia comercial de datos estructurados requieren revisión con configuración completa. La landing es dinámica por connection().
- Movimiento reducido y estilos focus-visible presentes. Contraste real sobre fotos, reflow, navegación por teclado y rendimiento necesitan navegador.
- Capturas de Marito provisionales: revisar privacidad, legibilidad y conveniencia comercial antes de publicar. Verificar archivos de fotos locales y atribución CC BY-SA.

## Ejecutar en local (sin publicar)
```bash
 git status -sb
 node -v
 npm -v
 npm test
 npm run lint
 npx --no-install tsc --noEmit
 npm run build
 npm audit --omit=dev
 npm audit
```
Ejecutar por separado si falla un comando. No ejecutar npm audit fix --force ni compartir .env. Si falta node_modules, usar npm ci con el lockfile existente. Las auditorías consultan el registro y pueden fallar por red; no interpretar fallo como cero vulnerabilidades. Revisar los hallazgos antes de cambiar versiones.

## Gate operativo pendiente
- Probar build de producción local, rutas /servicios, /stack, /contacto, navegación, tema y formulario en entorno autorizado. Usar credenciales de pruebas y SMTP de pruebas; no copiar secretos de producción al chat.
- Verificar 320, 390, 768, 1024 y 1440px, ambos temas, zoom 200%, teclado, reduced-motion, menú y anclas; Lighthouse móvil y escritorio, verificar LCP/CLS/INP (INP real requiere datos de campo o medición de interacción apropiada).
- Revisar next.config, package-lock, Dockerfile, compose, cabeceras y CSP de Caddy, TLS, secretos runtime, límites de peticiones y conectividad saliente. Verificar backup y rollback antes de despliegue.
- Validar widget con hostname y action de entorno, cambio de tema, token inválido/expirado y envío real autorizado; confirmar recepción y posibilidad de responder desde correo institucional.
- No hacer push ni deploy hasta resolver bloqueantes y obtener aprobación.
