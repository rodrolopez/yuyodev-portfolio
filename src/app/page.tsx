import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { connection } from 'next/server';
import ContactForm from './contacto/contact-form';
import LandingMotion from '../components/LandingMotion';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const services = [
  { title: 'Desarrollo a medida', description: 'Sitios web, sistemas de gestión y plataformas pensadas para tu negocio.', id: 'desarrollo' },
  { title: 'Automatización', description: 'Simplificamos procesos repetitivos para que puedas dedicar tiempo a lo importante.', id: 'automatizacion' },
  { title: 'Integración y mejora', description: 'Conectamos herramientas y hacemos evolucionar los sistemas que ya utilizás.', id: 'integracion' },
];

const groups = [
  { id: 'desarrollo', title: 'Desarrollo a medida', phrase: 'De una idea a una herramienta que funciona.', items: [ ['Sitios web y presencia digital', 'Páginas institucionales y landings que comunican tu identidad y acercan nuevos clientes.'], ['Sistemas de gestión', 'Organización de turnos, clientes, operaciones y procesos de control en un mismo lugar.'], ['Productos y plataformas', 'Aplicaciones y plataformas SaaS diseñadas según las necesidades del proyecto.'] ] },
  { id: 'automatizacion', title: 'Automatización', phrase: 'Menos tareas repetitivas. Más tiempo para tu negocio.', items: [ ['Flujos de trabajo', 'Automatización de tareas administrativas, registros y procesos repetitivos.'], ['Asistentes y bots', 'Herramientas conversacionales e integraciones para atender consultas y facilitar operaciones.'] ] },
  { id: 'integracion', title: 'Integración y mejora', phrase: 'Lo que ya tenés también puede evolucionar.', items: [ ['APIs y conexiones', 'Conectamos aplicaciones y servicios para que la información circule entre tus herramientas.'], ['Datos y control', 'Paneles, reportes, auditoría y gestión de contenido para trabajar con información organizada.'], ['Evolución de sistemas', 'Revisamos necesidades y diseñamos mejoras sobre sistemas existentes.'] ] },
];

export default async function Home() {
  // Read only public widget configuration at request time (not Docker build time).
  await connection();
  return (
    <main id="contenido" className="yd-home" tabIndex={-1}>
      <LandingMotion />
      <section className="yd-hero yd-shell" aria-labelledby="yd-title">
        <div className="yd-hero-copy">
          <p className="yd-kicker">Estudio de software<br />San Juan, Argentina</p>
          <h1 id="yd-title" className="yd-wordmark" aria-label="YuyoDev">
            <span aria-hidden="true">Yuyo</span><span aria-hidden="true">Dev</span>
          </h1>
          <p className="yd-intro">Software, productos y soluciones digitales con una mirada humana y de largo plazo.</p>
          <div className="yd-actions">
            <Link className="yd-button" href="#servicios">Conocé nuestros servicios <span aria-hidden="true">↗</span></Link>
            <Link className="yd-text-link" href="#productos">Ver productos <span aria-hidden="true">↘</span></Link>
          </div>
        </div>
        <figure className="yd-landscape">
          <div className="yd-photo-shape"><Image src="/fotografias/pedernal.jpg" alt="Viñedos del Valle de Pedernal frente a las montañas de San Juan" fill preload sizes="(max-width: 760px) 100vw, (max-width: 1720px) 56vw, 960px" /></div>
          <figcaption>Valle de Pedernal, San Juan · <a href="https://commons.wikimedia.org/wiki/File:Vi%C3%B1edos_en_el_Valle_de_Pedernal,_San_Juan,_Argentina.JPG">Enrique Guardia</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · recorte visual</figcaption>
        </figure>
      </section>

      <section id="servicios" className="yd-services yd-shell" aria-labelledby="yd-services-title">
        <div className="yd-section-label"><span>Nuestros servicios</span><span aria-hidden="true" /></div>
        <div className="yd-services-layout">
          <figure className="yd-editorial-photo yd-architecture-photo">
              <Image src="/fotografias/arquitectura.jpg" alt="Pasarela de hormigón entre árboles y sombras" fill sizes="(max-width: 760px) 100vw, (max-width: 1720px) 43vw, 740px" />
            </figure>
          <div className="yd-services-content">
          <div className="yd-services-lead">
            <h2 id="yd-services-title">Soluciones digitales para negocios que <em>evolucionan.</em></h2>
            <p>Explorá cada área para conocer cómo podemos ayudarte.</p>

          </div>
          <div className="yd-service-list">
            {services.map((service) => (
              <details key={service.id} id={service.id} className="yd-service yd-service-expand">
                <summary>
                  <span className="yd-service-summary-copy"><span className="yd-service-name">{service.title}</span><span className="yd-service-description">{service.description}</span></span>
                  <span className="yd-service-indicator" aria-hidden="true" />
                </summary>
                <div className="yd-service-expanded">
                  <dl>{groups.find(group => group.id === service.id)?.items.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
                  <a className="yd-text-link" href="#contacto">Hablemos de tu proyecto <span aria-hidden="true">↗</span></a>
                </div>
              </details>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section id="productos" className="yd-product yd-marito" aria-labelledby="yd-product-title">
        <div className="yd-shell yd-marito-inner">
          <div className="yd-marito-label"><p className="yd-kicker">Productos propios / YuyoDev</p><p>En desarrollo</p></div>
          <div className="yd-marito-intro">
            <div>
              <h2 id="yd-product-title">Hola<br />Marito<span aria-hidden="true">.</span></h2>
              <p className="yd-marito-phrase">Hacé lugar para crecer.</p>
            </div>
            <div className="yd-marito-description">
              <Image src="/marito/personaje.webp" alt="Personaje provisional de Marito, sonriente y con anteojos" width={480} height={480} sizes="(max-width: 760px) 120px, 180px" className="yd-marito-character" />
              <p>Tu agenda, tu equipo y tus números, conectados. Una herramienta para negocios que trabajan con turnos y quieren dedicar más tiempo a lo que hacen mejor.</p>
              <Link className="yd-text-link" href="#contacto">Consultanos sobre Marito <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <details className="yd-marito-preview">
            <summary>Explorá las primeras vistas del producto <span aria-hidden="true">+</span></summary>
          <div className="yd-marito-showcase">
            <figure className="yd-marito-agenda">
              <Image src="/marito/agenda.webp" alt="Vista de la agenda con filtros por sucursal, profesional y fecha" width={1104} height={563} sizes="(max-width: 800px) 90vw, 55vw" />
              <figcaption><strong>Tu negocio, en orden.</strong><span>Agenda diaria y semanal, profesionales y sucursales.</span></figcaption>
            </figure>
            <figure className="yd-marito-booking">
              <Image src="/marito/reserva.webp" alt="Flujo de reserva pública con selección de sucursal y servicio" width={896} height={702} sizes="(max-width: 800px) 90vw, 32vw" />
              <figcaption><strong>Reservar, sin vueltas.</strong><span>Tus clientes eligen servicio, profesional y horario.</span></figcaption>
            </figure>
          </div>
          <p className="yd-marito-disclaimer">Vistas del producto en desarrollo. Capturas de la aplicación con datos ocultos; identidad visual provisional.</p>
          </details>
        </div>
      </section>

      <section id="nosotros" className="yd-about yd-shell" aria-labelledby="yd-about-title">
        <div className="yd-section-label"><span>Nuestras raíces</span><span aria-hidden="true" /></div>
        <div className="yd-about-layout"><h2 id="yd-about-title">Tecnología<br />con raíces.</h2><p>YuyoDev nace en San Juan, inspirado en las plantas que crecen incluso en condiciones difíciles. Esa mirada guía nuestra forma de construir software: con bases sólidas, capacidad de adaptación y atención a las necesidades reales de cada negocio.</p></div>
        <div className="yd-roots-photos">
          <figure className="yd-roots-main">
            <div className="yd-editorial-photo yd-resilience-photo"><Image src="/fotografias/resistencia.jpg" alt="Pequeña planta verde creciendo entre el cemento" fill sizes="(max-width: 760px) 92vw, (max-width: 1720px) 69vw, 1180px" /></div>
            <figcaption>Crecer donde parecía imposible.</figcaption>
          </figure>
          <figure className="yd-roots-detail">
            <div className="yd-editorial-photo yd-gardening-photo"><Image src="/fotografias/jardineria.jpg" alt="Manos podando una planta con tijeras de jardín" fill sizes="(max-width: 760px) 46vw, (max-width: 1720px) 30vw, 520px" /></div>
            <figcaption>El cuidado también es parte del proceso.</figcaption>
          </figure>
        </div>
      </section>
      <ContactForm siteKey={process.env.TURNSTILE_SITE_KEY ?? ''} action={process.env.TURNSTILE_EXPECTED_ACTION ?? ''} />
      <footer className="yd-site-footer">
        <div className="yd-shell yd-footer-inner">
          <div className="yd-footer-top"><p className="yd-kicker">Desde San Juan, Argentina.</p><a className="yd-footer-toplink" href="#contenido">Volver arriba <span aria-hidden="true">↑</span></a></div>
          <div className="yd-footer-brand"><p className="yd-footer-wordmark" aria-label="YuyoDev"><span aria-hidden="true">Yuyo</span><span aria-hidden="true">Dev</span></p></div>
          <p className="yd-footer-phrase">Las buenas ideas también echan raíces.</p>
          <div className="yd-footer-links">
            <nav aria-label="Navegación del pie de página"><h2>Explorá</h2><a href="#servicios">Servicios</a><a href="#productos">Productos</a><a href="#nosotros">Nosotros</a><a href="#contacto">Contacto</a></nav>
            <div><h2>Estemos en contacto</h2><a href="mailto:contacto@yuyodev.com.ar">contacto@yuyodev.com.ar <span aria-hidden="true">↗</span></a><p>Estudio de software · San Juan, Argentina</p></div>
          </div>
          <div className="yd-footer-bottom"><span>© {new Date().getFullYear()} YuyoDev</span><span>Software con una mirada humana.</span></div>
        </div>
      </footer>
    </main>
  );
}
