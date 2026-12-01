import { headers } from "next/headers";
import { PrintButton } from "@/components/PrintButton";
import { certificates, compliance, education, experience, profile, projects, skillGroups } from "@/lib/profile";

export const metadata = {
  title: "CV — Cristian Fitata",
};

function shortUrl(url) {
  const parsed = new URL(url);
  return `${parsed.host.replace(/^www\./, "")}${parsed.pathname.replace(/\/$/, "")}`;
}

async function portfolioUrl() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  if (!host) return "/";
  const proto = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}/`;
}

export default async function CvPage() {
  const site = await portfolioUrl();

  return (
    <main className="sheet cv" id="cv">
      <header>
        <div>
          <h1>Cristian Daniel Fitata Garcia</h1>
          <p className="role">{profile.role}</p>
          <p>{profile.tagline}</p>
          <p>
            <a href={site} target="_blank" rel="noreferrer">
              Ver portafolio
            </a>
          </p>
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

      <section aria-labelledby="cv-certificados">
        <h2 id="cv-certificados">Certificaciones</h2>
        <ul>
          {compliance.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.text}
            </li>
          ))}
          {certificates.map((item) => (
            <li key={item.name}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.name}
                </a>
              ) : (
                item.name
              )}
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

      <section aria-labelledby="cv-contacto">
        <h2 id="cv-contacto">Contacto</h2>
        <ul>
          <li>Correo: {profile.email}</li>
          <li>Celular: {profile.phone}</li>
          <li>
            GitHub:{" "}
            <a href={profile.github} target="_blank" rel="noreferrer">
              {shortUrl(profile.github)}
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {shortUrl(profile.linkedin)}
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
