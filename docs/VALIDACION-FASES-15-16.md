# Fases 15–16: navegación y medición local

Se unifica el estilo de los cuatro enlaces del encabezado. Se conserva aria-current, el subrayado animado, el foco y la barra de progreso. No se modifica la lógica de contacto ni los recursos fotográficos.

## Puerta de aceptación

- npm test, npm run lint, npx --no-install tsc --noEmit, npm run build, npm audit.
- npm start; desde otra terminal comprobar HTTP 200 en /, /robots.txt, /sitemap.xml y /social-yuyodev.png; comprobar HTTP 308 y Location en /servicios, /stack y /contacto.
- Lighthouse en Chrome, navegación, mobile y desktop, cuatro categorías, sin extensiones; repetir tres veces si hay variación y conservar informes. Objetivos orientativos: rendimiento >=90, accesibilidad >=95, buenas prácticas >=95, SEO 100. Registrar LCP, CLS, TBT y diagnósticos. No equivalen a métricas de usuarios reales.
- Revisar navegación por teclado, foco visible, Escape en menú, anclas, tema persistente, movimiento reducido y ausencia de desbordamiento a 320, 390, 768 y 1440 px. Revisar contraste en ambos temas.
- Turnstile/SMTP reales y políticas Caddy siguen pendientes. No aprobar scripts npm automáticamente ni publicar todavía.
