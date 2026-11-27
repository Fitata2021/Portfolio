import { PrintButton } from "@/components/PrintButton";
import { education, experience, profile, projects, skillGroups } from "@/lib/profile";

export const metadata = {
  title: "CV — Cristian Fitata",
};

export default function CvPage() {
  return (
    <main className="sheet cv" id="cv">
      <header>
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p>{profile.tagline}</p>
        </div>
        <div className="no-print">
          <PrintButton />
          <p>
            <a href="/">Volver al portafolio</a>
          </p>
        </div>
      </header>

      <section aria-labelledby="cv-perfil">
        <h2 id="cv-perfil">Perfil</h2>
        <p>
          Arquitectura de agentes conversacionales, automatización enterprise y despliegue en AWS
          con observabilidad, cumplimiento y control de costo.
        </p>
      </section>

      <section aria-labelledby="cv-formacion">
        <h2 id="cv-formacion">Formación</h2>
        <ul>
          {education.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.school}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-experiencia">
        <h2 id="cv-experiencia">Experiencia</h2>
        {experience.map((job) => (
          <article key={job.role}>
            <h3>
              {job.role} · {job.company}
            </h3>
            <p>{job.period}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="cv-proyectos">
        <h2 id="cv-proyectos">Proyectos</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.title}>
              <strong>{project.title}.</strong> {project.description}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-stack">
        <h2 id="cv-stack">Stack</h2>
        {skillGroups.map((group) => (
          <p key={group.title}>
            <strong>{group.title}: </strong>
            {group.items.join(", ")}
          </p>
        ))}
      </section>
    </main>
  );
}
