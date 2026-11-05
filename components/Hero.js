import { profile } from "@/lib/profile";
import { Avatar } from "@/components/Avatar";
import { CodeWindow } from "@/components/CodeWindow";

function hrefOrContact(url) {
  return url || "#contacto";
}

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="nombre">
      <div>
        <Avatar />
        <p className="kicker">// portfolio.tsx</p>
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
          <a className="btn btn-ghost" href={hrefOrContact(profile.github)}>
            GitHub
          </a>
          <a className="btn btn-ghost" href={hrefOrContact(profile.linkedin)}>
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.email ? `mailto:${profile.email}` : "#contacto"}>
            Email
          </a>
        </div>
      </div>
      <CodeWindow />
    </section>
  );
}
