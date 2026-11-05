import { profile } from "@/lib/profile";
import { ContactForm } from "@/components/ContactForm";

export function Contact() {
  return (
    <section className="section" id="contacto" aria-labelledby="titulo-contacto">
      <div className="section-head">
        <h2 id="titulo-contacto">Contacto</h2>
        <span className="file-tag">contact.tsx</span>
      </div>
      <div className="contact">
        <div className="panel">
          <p className="presence">
            <span className="dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </p>
          <p>
            Escríbeme si necesitas arquitectura de agentes, automatización sobre sistemas que ya
            están en producción, o una revisión de cumplimiento y costo en AWS.
          </p>
          <div className="actions">
            <a className="btn btn-ghost" href={profile.github || "#contacto"}>
              GitHub
            </a>
            <a className="btn btn-ghost" href={profile.linkedin || "#contacto"}>
              LinkedIn
            </a>
            <a className="btn btn-cyan" href={profile.email ? `mailto:${profile.email}` : "#contacto"}>
              Email
            </a>
          </div>
        </div>
        <div className="panel">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
