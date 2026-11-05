import { skillGroups } from "@/lib/profile";

export function Skills() {
  return (
    <section className="section" id="especializacion" aria-labelledby="titulo-skills">
      <div className="section-head">
        <h2 id="titulo-skills">Áreas de especialización</h2>
        <span className="file-tag">skills.json</span>
      </div>
      <div className="skills">
        {skillGroups.map((group) => (
          <article className="panel" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="badges">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
