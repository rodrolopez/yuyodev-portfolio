# Fase 14 — SEO y rendimiento

- Dominio canónico asumido: https://yuyodev.com.ar/ (confirmar en Caddy antes del despliegue).
- Sitemap con una URL indexable; rutas históricas conservan sus redirecciones.
- Metadatos institucionales, Organization JSON-LD y tarjeta social con logo original.
- Fotos originales conservadas; next/image ya optimiza el contenido. Ajuste de sizes y preload únicamente en hero. No se han medido ahorros reales.
- Node 24 en .nvmrc, coherente con Dockerfile. No modifica el entorno automáticamente.
- No se alteran formulario, CSS, animaciones, dependencias ni configuración de infraestructura.

## Pendientes

Ejecutar npm ci, npm test, npm run lint, npx --no-install tsc --noEmit, npm run build y npm audit bajo Node 24. Ejecutar npm start y verificar /robots.txt, /sitemap.xml, /social-yuyodev.png, canonical, metadata, imágenes optimizadas y redirecciones. Medir Lighthouse en modo móvil y escritorio sobre build de producción; comprobar LCP, CLS, TBT, contraste y teclado. INP real requiere datos de campo. Verificar Turnstile y SMTP en entorno autorizado. Revisar .dockerignore y Caddy (sin publicar secretos). No borrar recursos históricos hasta verificar referencias fuera de src. No publicar staging indexable.
