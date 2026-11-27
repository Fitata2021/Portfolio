import { profile } from "@/lib/profile";
import { Avatar } from "@/components/Avatar";
import { MailButton } from "@/components/mail";

function hrefOrContact(url) {
  return url || "#contacto";
}

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="nombre">
      <Avatar />
      <div>
        <h1 id="nombre">{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="actions">
          <a className="btn btn-gold" href="/cv">
            Descargar CV
          </a>
          <a className="btn btn-cyan" href="#proyectos">
            Ver Proyectos
          </a>
          <a
            className="btn btn-ghost"
            href={hrefOrContact(profile.github)}
            {...(profile.github ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            GitHub
          </a>
          <a
            className="btn btn-ghost"
            href={hrefOrContact(profile.linkedin)}
            {...(profile.linkedin ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            LinkedIn
          </a>
          <MailButton className="btn btn-ghost" email={profile.email}>
            Email
          </MailButton>
        </div>
      </div>
    </section>
  );
}
