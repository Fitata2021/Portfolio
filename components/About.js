import { about } from "@/lib/profile";

export function About() {
  return (
    <section className="section" id="sobre-mi" aria-labelledby="titulo-sobre">
      <div className="section-head">
        <h2 id="titulo-sobre">Sobre   Mí</h2>
      </div>
      <div className="about-grid">
        <div className="panel">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="panel">
          <p className="kicker">Enfoque</p>
          <p>Detectar fricciones reales y priorizar dónde tiene sentido aplicar IA o automatización.</p>
          <p>Construir sistemas útiles y mantenibles desde agentes hasta aplicaciones full-stack que se adapten a los flujos existentes.</p>
          <p>Propender por el equilibrio entre rendimiento, costos y seguridad desde el diseño inicial.</p>
          <p>Conectar las capacidades de IA con bases, servicios y procesos ya establecidos sin romper lo que funciona.</p>
        </div>
      </div>
    </section>
  );
}
