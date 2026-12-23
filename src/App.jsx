import "./App.css";

/* =========================================
   DATOS PERSONALES
========================================= */

const GITHUB_URL = "https://github.com/FlorianMachaca";

const GUSSA_REPO_URL =
  "https://github.com/FlorianMachaca/gussa-system";

const CERAMICAS_REPO_URL =
  "https://github.com/FlorianMachaca/ceramicas-wari-api";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/florian-machaca-chacceri-4460b6388/";

const EMAIL = "florianmachaca17@gmail.com";

const projects = [
  {
    name: "EXPREssANDINO", area: "TRANSPORTE Y LOGÍSTICA",
    summary: "Plataforma para buscar viajes, elegir asientos y rastrear encomiendas. Separa los accesos de pasajeros, empresas y administradores.",
    stack: ["Java 21", "Spring Boot", "React", "PostgreSQL"],
    more: "¿Qué se probó en la nube?",
    detail: "La demo académica usó Cloudflare Workers, Render y Neon. Se comprobó que dos pasajeros no pudieran reservar el mismo asiento y que los datos se conservaran tras reiniciar el servidor."
  },
  {
    name: "HTDO", area: "MENSAJERÍA EN TIEMPO REAL",
    summary: "Chats privados y grupales con una biblioteca para recuperar archivos, notas y mensajes guardados. Los espacios permiten organizar el contenido por tema.",
    stack: ["React", "TypeScript", "NestJS", "Socket.IO", "SQL Server"],
    more: "Cómo se gestionan los permisos",
    detail: "El servidor vuelve a comprobar los permisos al abrir archivos y referencias guardadas. Las pruebas locales incluyeron chats, archivos privados y estados temporales."
  },
  {
    name: "FUTGO", area: "DEPORTE EN HUAMANGA",
    summary: "Aplicación web para comparar canchas de grass sintético en Ayacucho, filtrar opciones y guardar favoritas. Incluye vistas para jugadores y propietarios.",
    stack: ["React", "Spring Boot", "PostgreSQL", "Flyway"],
    more: "Reservas y pruebas en seis tamaños de pantalla",
    detail: "Las fichas de canchas reales son informativas. Para ensayar reservas y pagos se usaron canchas ficticias. La versión web aprobó 31 pruebas con Maven y 78 con Playwright."
  },
  {
    name: "GUSSA System", area: "GESTIÓN COMERCIAL",
    summary: "Sistema para una heladería artesanal. En este proyecto de equipo participé en la interfaz y la lógica de ventas, productos, inventario y reportes.",
    stack: ["React", "Python", "FastAPI", "SQL Server"],
    more: "Del catálogo al punto de venta",
    detail: "Los clientes pueden explorar el catálogo y preparar un pedido. El personal gestiona compras, pedidos y ventas desde el panel administrativo.",
    repo: GUSSA_REPO_URL
  },
  {
    name: "Cerámicas Wari API", area: "API REST",
    summary: "Diez módulos para gestionar la producción y venta de cerámica artesanal, desde las materias primas y los proveedores hasta los pedidos y pagos.",
    stack: ["Java 21", "Spring Boot", "JPA", "SQL Server"],
    more: "Validaciones y errores HTTP",
    detail: "La capa de servicios comprueba las relaciones entre registros. La API centraliza las excepciones y devuelve errores HTTP cuando una operación entra en conflicto con datos existentes.",
    repo: CERAMICAS_REPO_URL
  },
  {
    name: "HRSTYLE", area: "COMERCIO ELECTRÓNICO",
    summary: "Tienda de moda urbana con catálogo, combinaciones de prendas en Outfit Studio, carrito y gestión de pedidos. El proceso de compra simula el pago.",
    stack: ["React", "TypeScript", "Express", "SQL Server"],
    more: "Acceso de clientes y administradores",
    detail: "El panel permite gestionar inventario, promociones y pedidos. La API verifica los permisos de cada rol. La validación local incluyó pruebas unitarias, de integración y de extremo a extremo."
  }
];

const gallery = [
  [0,"andino","Portal de viajes y búsqueda de pasajes","Captura del portal"],
  [2,"futgo","Inicio y catálogo de canchas en Huamanga","Captura de prueba"],
  [5,"hrstyle","Inicio de la tienda de moda urbana","Captura de prueba"],
  [3,"gussa","Panel de ventas de la heladería","Vista del panel"],
  [1,"htdo","Diseño original de las doce vistas de HTDO","Prototipo de interfaz"],
  [4,"wari","Rutas del controlador de productos","Documentación de la API"]
].map(([id,slug,alt,label])=>({...projects[id],slug,alt,label,src:'/galeria/'+slug+'.webp'}));

function App() {
  return (
    <div id="inicio">
      <div className="cover">
        <header className="wrap">
          <a className="logo" href="#inicio" aria-label="Florian Machaca, inicio">FM<span>.</span></a>
          <nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#habilidades">Habilidades</a><a href={GITHUB_URL}>GitHub ↗</a></nav>
          <a className="contact" href="#contacto">Contacto ↗</a>
        </header>
        <section className="hero wrap">
          <div className="intro">
            <p className="status">Disponible para prácticas preprofesionales</p>
            <h1>Florian<br/><em>Machaca.</em></h1>
            <h2>Desarrollador web &amp; backend</h2>
            <p className="bio">Estudiante de Ingeniería de Sistemas en la UNSCH. Desarrollo soluciones web, API REST y aplicaciones con bases de datos, desde la interfaz hasta la lógica de negocio.</p>
            <div className="actions"><a className="cta" href="#proyectos">Ver proyectos ↓</a><a className="cv" href="/cv/Florian-Machaca-CV.pdf" target="_blank" rel="noopener noreferrer">Ver CV ↗</a></div>
          </div>
          <div className="stage" aria-label="Proyectos destacados">
            <div className="art">
              <div className="floor" aria-hidden="true"></div>
              <div className="rear" aria-hidden="true"><img src={gallery[1].src} alt=""/></div>
              <div className="device">
                <div className="window"><div className="bar"><i></i><i></i><i></i><span>Vista del proyecto</span></div>
                  <div className="screen">{gallery.slice(0,4).map((p,i)=><img key={p.slug} className={i===0?"slide active":"slide"} src={p.src} alt={p.alt} aria-hidden={i!==0}/>)}</div>
                </div>
                <div className="device-base" aria-hidden="true"></div>
              </div>
              <div className="glass-note"><span className="project-dot"></span><div><strong className="feature-name">EXPREssANDINO</strong><small className="feature-area">Transporte y logística</small></div></div>
            </div>
            <div className="controls">
              <a className="current" aria-live="polite" href="#andino">Explorar proyecto ↗</a><span className="slide-count">01 / 04</span>
              <button type="button" aria-label="Proyecto anterior" data-move="-1">←</button>
              <button type="button" aria-label="Proyecto siguiente" data-move="1">→</button>
            </div>
          </div>
        </section>
      </div>
      <main>
        <section className="wrap projects" id="proyectos">
          <div className="heading"><h2>Proyectos <em>seleccionados</em></h2><a href={GITHUB_URL}>Ver GitHub ↗</a></div>
          <div className="gallery">
            {gallery.map(p=>(
              <article id={p.slug} key={p.slug}>
                {p.slug==='wari' ?
                  <a className="panel api" href={CERAMICAS_REPO_URL+'/blob/main/src/main/java/com/florian/ceramicaswari/controller/ProductoController.java'}>
                    <div><strong>ProductoController.java ↗</strong>
                    <code><b>GET</b> /api/productos</code>
                    <code><b>GET</b> /api/productos/buscar?nombre=</code>
                    <code><b>POST</b> /api/productos</code>
                    <code><b>PUT</b> /api/productos/&#123;id&#125;</code>
                    <code><b>DELETE</b> /api/productos/&#123;id&#125;</code></div>
                  </a> :
                  <button type="button" className="panel preview" aria-label={'Ampliar '+p.alt}>
                    <span className="shot"><img loading="lazy" src={p.src} alt={p.alt}/></span><span className="expand">↗</span>
                  </button>}
                <div className="legend">{p.area} <span>· {p.label}</span></div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul>{p.stack.map(t=><li key={t}>{t}</li>)}</ul>
                <details><summary>{p.more}</summary><p>{p.detail}</p></details>
                {p.repo && <a className="source" href={p.repo}>Ver código en GitHub ↗</a>}
              </article>
            ))}
          </div>
        </section>
        <section className="skills" id="habilidades">
          <div className="wrap split"><h2>Habilidades<br/><em>técnicas</em></h2>
          <dl><dt>Backend</dt><dd>Java, Spring Boot, Python, FastAPI, NestJS, Express y Socket.IO</dd>
          <dt>Frontend</dt><dd>React, TypeScript, JavaScript, HTML, CSS y Vite</dd>
          <dt>Datos</dt><dd>PostgreSQL, SQL Server, MySQL, JPA y Flyway</dd>
          <dt>Herramientas</dt><dd>Git, GitHub, Docker, Playwright y Spec Kit</dd></dl></div>
        </section>
      </main>
      <footer id="contacto"><div className="wrap">
        <div className="contact-grid">
          <div className="contact-intro">
            <p className="status">Ayacucho, Perú · Disponibilidad para prácticas</p>
            <h2>Construyamos<br/><em>algo juntos.</em></h2>
            <p>Me interesa aportar a equipos de desarrollo web y backend, aprender de profesionales y participar en proyectos con impacto real.</p>
            <a className="contact-cta" href={`mailto:${EMAIL}`}>Enviarme un correo <span>↗</span></a>
          </div>
          <div className="contact-card">
            <div className="contact-top"><div className="contact-monogram">FM<span>.</span></div><div><h3>Florian Machaca Chacceri</h3><p>Ingeniería de Sistemas · UNSCH</p></div></div>
            <a className="contact-link email-link" href={`mailto:${EMAIL}`}><div><small>Correo electrónico</small><strong>{EMAIL}</strong></div><span>↗</span></a>
            <a className="contact-link" href={LINKEDIN_URL}><div><small>Perfil profesional</small><strong>LinkedIn</strong></div><span>↗</span></a>
            <a className="contact-link" href={GITHUB_URL}><div><small>Repositorios</small><strong>GitHub</strong></div><span>↗</span></a>
            <a className="contact-link" href="/cv/Florian-Machaca-CV.pdf" target="_blank" rel="noopener noreferrer"><div><small>Currículum en PDF</small><strong>Ver CV</strong></div><span>↗</span></a>
          </div>
        </div>
        <div className="links"><strong>Florian Machaca Chacceri</strong><a href="#proyectos">Proyectos</a><a href="#habilidades">Habilidades</a><a href="#inicio">Volver al inicio ↑</a></div>
      </div></footer>
      <dialog aria-label="Vista ampliada del proyecto"><div><p></p><button type="button" aria-label="Cerrar imagen">Cerrar ×</button></div><img alt=""/></dialog>
    </div>
  )
}
export default App
