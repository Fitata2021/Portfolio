import { certificates, certificateSlots, compliance, education } from "@/lib/profile";

export function Certifications() {
  const slots = certificates.length
    ? certificates
    : certificateSlots.map((name) => ({ name, image: "", href: "" }));

  return (
    <section className="section" id="certificaciones" aria-labelledby="titulo-cert">
      <div className="section-head">
        <h2 id="titulo-cert">Formación y Certificaciones</h2>
      </div>
      <div className="education">
        {education.map((item) => (
          <article className="panel" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.school}</p>
          </article>
        ))}
      </div>
      <div className="certs">
        {compliance.map((item) => (
          <article className="panel cert" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <div className="slots" aria-label="Certificados">
        {slots.map((slot) =>
          slot.image ? (
            <a
              className="slot"
              key={slot.name}
              href={slot.href || "#certificaciones"}
              {...(slot.href ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <img src={slot.image} alt="" />
              <span>{slot.name}</span>
            </a>
          ) : (
            <div className="slot" key={slot.name}>
              {slot.name}
              <span>Espacio para el badge</span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
