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
    <div className="portfolio">
      {/* =========================
          NAVBAR
      ========================= */}

      <header className="navbar">
        <a href="#inicio" className="logo">
          FLORIAN<span>.</span>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#contacto" className="nav-button">
          Contactarme
        </a>
      </header>

      {/* =========================
          HERO
      ========================= */}

      <main id="inicio" className="hero">
        <div className="hero-content">
          <p className="hero-tag">
            ESTUDIANTE DE INGENIERÍA DE SISTEMAS
          </p>

          <h1>
            Hola, soy <span>Florian</span>
            <br />
            Machaca Chacceri.
          </h1>

          <p className="hero-description">
            Estudio Ingeniería de Sistemas en la UNSCH y busco prácticas en desarrollo web.
            Trabajo con Java, Spring Boot y React para crear aplicaciones de reservas, ventas y mensajería.
          </p>

          <div className="hero-buttons">
            <a href="#proyectos" className="primary-button">
              Ver mis proyectos →
            </a>

            <a
              href="/cv/Florian-Machaca-CV.pdf"
              className="secondary-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver CV ↗
            </a>
          </div>

          <div className="hero-social">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href={`mailto:${EMAIL}`}>
              Email ↗
            </a>
          </div>

          <div className="hero-info">
            <span>Ayacucho, Perú</span>
            <span>Desarrollo Web & Software</span>
          </div>
        </div>

        {/* TARJETA DE CÓDIGO */}

        <div className="hero-card">
          <div className="card-top">
            <span className="status"></span>
            Disponible para prácticas preprofesionales
          </div>

          <div className="code-window">
            <div className="code-line">
              <span className="purple">const</span>{" "}
              <span className="blue">developer</span> = {"{"}
            </div>

            <div className="code-line indent">
              <span className="green">name:</span>{" "}
              <span className="orange">"Florian"</span>,
            </div>

            <div className="code-line indent">
              <span className="green">perfil:</span>{" "}
              <span className="orange">"Estudiante"</span>,
            </div>

            <div className="code-line indent">
              <span className="green">location:</span>{" "}
              <span className="orange">"Ayacucho, Peru"</span>,
            </div>

            <div className="code-line indent">
              <span className="green">stack:</span> [
            </div>

            <div className="code-line double-indent">
              <span className="orange">"Java"</span>,
            </div>

            <div className="code-line double-indent">
              <span className="orange">"React"</span>,
            </div>

            <div className="code-line double-indent">
              <span className="orange">"Python"</span>,
            </div>

            <div className="code-line double-indent">
              <span className="orange">"SQL Server"</span>
            </div>

            <div className="code-line indent">]</div>

            <div className="code-line">
              {"}"}
            </div>
          </div>
        </div>
      </main>

      <section id="proyectos" className="projects-section">
        <div className="projects-header"><h2>Proyectos <span>seleccionados</span></h2></div>
        <div className="projects-grid">
          {projects.map(project => (
            <article className="project-card" key={project.name}>
              <div className="project-content">
                <span className="project-type">{project.area}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="project-tech">{project.stack.map(tool => <span key={tool}>{tool}</span>)}</div>
                <details>
                  <summary>{project.more}</summary>
                  <p>{project.detail}</p>
                </details>
                {project.repo && <a className="project-link" href={project.repo} target="_blank" rel="noopener noreferrer">Ver código en GitHub ↗</a>}
                {project.image && <a className="project-link" href={project.image} target="_blank" rel="noopener noreferrer">Ver captura ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        id="sobre-mi"
        className="about-section"
      >
        <div className="about-header">
          <span className="section-label">
            SOBRE MÍ
          </span>

          <h2>De la atención al cliente <span>al desarrollo web</span></h2>
        </div>
        <div className="about-text">
          <p>Estudio en la Universidad Nacional de San Cristóbal de Huamanga, en Ayacucho.
          Entre 2023 y 2025 vendí productos de telefonía de Claro y Bitel. Aprendí a escuchar
          lo que necesitaba cada cliente y explicar las opciones con palabras sencillas.</p>
          <p>En mis proyectos me interesa cómo responde una aplicación ante situaciones concretas,
          como dos pasajeros que intentan reservar el mismo asiento o un jugador que necesita cambiar de horario.</p>
        </div>
      </section>
      <section id="habilidades" className="skills-section">
        <div className="skills-header"><h2>Habilidades <span>técnicas</span></h2></div>
        <div className="skills-grid">
          <div className="skill-card"><h3>Backend</h3><p>Java, Spring Boot, Python, FastAPI, NestJS, Express y APIs REST.</p></div>
          <div className="skill-card"><h3>Frontend</h3><p>React, TypeScript, JavaScript, HTML, CSS y Vite.</p></div>
          <div className="skill-card"><h3>Datos</h3><p>PostgreSQL, SQL Server, MySQL, JPA y migraciones con Flyway.</p></div>
          <div className="skill-card"><h3>Pruebas y herramientas</h3><p>Playwright, Git, GitHub, Docker y Spec Kit.</p></div>
        </div>
      </section>
      <section
        id="contacto"
        className="contact-section"
      >
        <div className="contact-card">
          <span className="section-label">
            CONTACTO
          </span>

          <h2>
            ¿Buscas practicante
            <br />
            <span>de desarrollo web?</span>
          </h2>

          <p>
            Estoy interesado en oportunidades como desarrollador junior,
            practicante de software o proyectos donde pueda aportar,
            aprender y continuar desarrollándome profesionalmente.
          </p>

          <div className="contact-actions">
            <a
              href={`mailto:${EMAIL}`}
              className="primary-button contact-button"
            >
              florianmachaca17@gmail.com
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button contact-button"
            >
              GitHub ↗
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button contact-button"
            >
              LinkedIn ↗
            </a>

            <a
              href="/cv/Florian-Machaca-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button contact-button"
            >
              Ver CV ↗
            </a>
          </div>

          <div className="contact-info">
            <div>
              <span>UBICACIÓN</span>
              <p>Ayacucho, Perú</p>
            </div>

            <div>
              <span>DISPONIBILIDAD</span>
              <p>Prácticas · Junior · Proyectos</p>
            </div>

            <div>
              <span>ENFOQUE</span>
              <p>Backend · Web · Software</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">
        <div className="footer-logo">
          FLORIAN<span>.</span>
        </div>

        <p>
          © 2026 · Diseñado y desarrollado por Florian Machaca Chacceri.
        </p>

        <div className="footer-links">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="#inicio">
            ↑ Arriba
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;