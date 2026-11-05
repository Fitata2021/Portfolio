import { experience } from "@/lib/profile";

export function Experience() {
  return (
    <section className="section" id="experiencia" aria-labelledby="titulo-experiencia">
      <div className="section-head">
        <h2 id="titulo-experiencia">Experiencia profesional</h2>
        <span className="file-tag">experience.log</span>
      </div>
      <ol className="timeline">
        {experience.map((job) => (
          <li className="panel job" key={`${job.company}-${job.role}`}>
            <h3>{job.role}</h3>
            <p className="meta">
              <span className="company">{job.company}</span>
              {job.current ? <span className="now">Actual</span> : <span>{job.period}</span>}
            </p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
