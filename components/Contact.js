import { profile } from "@/lib/profile";
import { ContactForm } from "@/components/ContactForm";
import { MailButton } from "@/components/mail";

function shortUrl(url) {
  const parsed = new URL(url);
  return `${parsed.host.replace(/^www\./, "")}${parsed.pathname.replace(/\/$/, "")}`;
}

export function Contact() {
  return (
    <section className="section" id="contacto" aria-labelledby="titulo-contacto">
      <div className="section-head">
        <h2 id="titulo-contacto">Contacto</h2>
      </div>
      <div className="contact">
        <div className="panel">
          <p className="presence">
            <span className="dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </p>
          <p>
          Escríbeme si quieres conversar sobre diseño de agentes y sistemas con IA, desarrollo backend o full-stack, automatización de procesos o soluciones en AWS.
          </p>
          <dl className="contact-details">
            <div>
              <dt>Correo</dt>
              <dd>
                <MailButton email={profile.email}>{profile.email}</MailButton>
              </dd>
            </div>
            <div>
              <dt>Celular</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {shortUrl(profile.github)}
                </a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {shortUrl(profile.linkedin)}
                </a>
              </dd>
            </div>
          </dl>
          <div className="actions">
            <a
              className="btn btn-ghost"
              href={profile.github || "#contacto"}
              {...(profile.github ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              GitHub
            </a>
            <a
              className="btn btn-ghost"
              href={profile.linkedin || "#contacto"}
              {...(profile.linkedin ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              LinkedIn
            </a>
            <MailButton className="btn btn-cyan" email={profile.email}>
              <i className="fa-regular fa-envelope" aria-hidden="true" />
              Email
            </MailButton>
            <a className="btn btn-ghost" href={profile.whatsapp} target="_blank" rel="noreferrer">
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              WhatsApp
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
