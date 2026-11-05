import { projects } from "@/lib/profile";

function LinkSlot({ href, children }) {
  if (!href) {
    return (
      <a href="#contacto" aria-label={`${children}: agrega la URL en lib/profile.js`}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function Projects() {
  return (
    <section className="section" id="proyectos" aria-labelledby="titulo-proyectos">
      <div className="section-head">
        <h2 id="titulo-proyectos">Proyectos destacados</h2>
        <span className="file-tag">projects/</span>
      </div>
      <div className="projects">
        {projects.map((project, index) => (
          <article className="panel project" key={project.title}>
            <p className="index">{String(index + 1).padStart(2, "0")}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="badges">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="project-links">
              <LinkSlot href={project.repo}>Repositorio</LinkSlot>
              <LinkSlot href={project.demo}>Demo</LinkSlot>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
