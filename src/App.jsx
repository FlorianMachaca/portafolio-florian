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
    repo: GUSSA_REPO_URL, image: "/projects/gussa-dashboard.png"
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

function App() {
  return (
    <div id="inicio">
      <header className="wrap">
        <a className="brand" href="#inicio" aria-label="Florian Machaca, inicio">FM<span>.</span></a>
        <nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#sobre-mi">Sobre mí</a><a href="#habilidades">Habilidades</a></nav>
        <a className="contact" href="#contacto">Contacto ↗</a>
      </header>
      <main>
        <section className="hero wrap">
          <div className="intro">
            <p className="eyebrow status">Disponible para prácticas</p>
            <h1>Florian<br/>Machaca<span>.</span></h1>
            <p className="role">Desarrollo web y backend</p>
            <p className="bio">Estudio Ingeniería de Sistemas en la UNSCH, en Ayacucho. Desarrollo aplicaciones de reservas, ventas y mensajería con Java, Spring Boot y React.</p>
            <div className="buttons"><a className="primary" href="#proyectos">Ver proyectos ↓</a><a className="outline" href="/cv/Florian-Machaca-CV.pdf" target="_blank" rel="noopener noreferrer">Ver CV ↗</a></div>
          </div>
          <div className="stage" aria-hidden="true"><div className="art"><img src="/orbita.webp" width="1120" height="1120" alt=""/></div></div>
        </section>
        <section className="wrap projects" id="proyectos">
          <div className="split"><h2>Proyectos<span>.</span></h2><a href={GITHUB_URL}>GitHub ↗</a></div>
          <div className="gallery">
            {projects.map((project,i) => (
              <article key={project.name}>
                <div className={'poster p'+i} aria-hidden="true">
                  <div className="design"><i></i><i></i><i></i></div>
                  <strong>{['EXPREssANDINO','HTDO','FUTGO','GUSSA','Wari','HRSTYLE'][i]}</strong>
                </div>
                <div className="meta"><p className="eyebrow">{project.area}</p><h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <ul>{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
                  <details><summary>{project.more}</summary><p>{project.detail}</p></details>
                  {project.repo && <a className="code" href={project.repo}>Ver código ↗</a>}
                  {project.image && <a className="code" href={project.image} target="_blank" rel="noopener noreferrer">Ver captura ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap info" id="sobre-mi">
          <h2>Sobre mí<span>.</span></h2>
          <div><h3>Florian Machaca Chacceri</h3>
            <p>Estudio en la Universidad Nacional de San Cristóbal de Huamanga. Entre 2023 y 2025 vendí productos de telefonía de Claro y Bitel. Aprendí a escuchar a cada cliente y a explicar las opciones con palabras sencillas.</p>
            <p>Hoy me interesa cómo responde una aplicación cuando dos pasajeros intentan reservar el mismo asiento o cuando un jugador necesita cambiar de horario. Esas situaciones guían las pruebas de mis proyectos.</p>
          </div>
        </section>
        <section className="wrap info" id="habilidades">
          <h2>Habilidades<span>.</span></h2>
          <dl>
            <dt>Backend</dt><dd>Java, Spring Boot, Python, FastAPI, NestJS, Express y Socket.IO</dd>
            <dt>Frontend</dt><dd>React, TypeScript, JavaScript, HTML, CSS y Vite</dd>
            <dt>Datos</dt><dd>PostgreSQL, SQL Server, MySQL, JPA y Flyway</dd>
            <dt>Herramientas</dt><dd>Git, GitHub, Docker, Playwright y Spec Kit</dd>
          </dl>
        </section>
      </main>
      <footer id="contacto"><div className="wrap">
        <p className="eyebrow">Contacto</p>
        <h2>¿Hablamos?</h2>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL} ↗</a>
        <div className="links"><a href={GITHUB_URL}>GitHub ↗</a><a href={LINKEDIN_URL}>LinkedIn ↗</a><a href="/cv/Florian-Machaca-CV.pdf" target="_blank" rel="noopener noreferrer">Ver CV ↗</a><a href="#inicio">Volver arriba ↑</a></div>
      </div></footer>
    </div>
  )
}
export default App
