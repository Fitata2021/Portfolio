import { about } from "@/lib/profile";

export function About() {
  return (
    <section className="section" id="sobre-mi" aria-labelledby="titulo-sobre">
      <div className="section-head">
        <h2 id="titulo-sobre">Sobre mí</h2>
        <span className="file-tag">about.md</span>
      </div>
      <div className="about-grid">
        <div className="panel">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="panel">
          <p className="kicker">enfoque</p>
          <p>Arquitectura de agentes, no un chat suelto.</p>
          <p>Automatización que entra al sistema que ya existe, incluido AS/400.</p>
          <p>AWS con rastro de auditoría y un ojo en el costo por token.</p>
        </div>
      </div>
    </section>
  );
}
