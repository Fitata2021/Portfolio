export function CodeWindow() {
  const lines = [
    { n: 1, html: '<span class="tok-cmt"># agente listo para producción</span>' },
    { n: 2, html: '<span class="tok-key">agent</span> = <span class="tok-fn">Graph</span>(', },
    { n: 3, html: '    name=<span class="tok-str">"Cristian Daniel Fitata"</span>,', },
    { n: 4, html: '    stack=[<span class="tok-str">"LangGraph"</span>, <span class="tok-str">"RAG"</span>, <span class="tok-str">"UiPath"</span>],', },
    { n: 5, html: ")" },
    { n: 6, html: "" },
    { n: 7, html: '<span class="tok-key">agent</span>.<span class="tok-fn">guard</span>(compliance=[<span class="tok-str">"ISO-27001"</span>, <span class="tok-str">"SOC-2"</span>])', },
    { n: 8, html: '<span class="tok-key">agent</span>.<span class="tok-fn">ship</span>()', },
  ];

  return (
    <figure className="codewin">
      <div className="codewin-bar" aria-hidden="true">
        <span className="traffic" />
        <span className="traffic" />
        <span className="traffic" />
        <span className="codewin-tab is-active">architect.py</span>
        <span className="codewin-tab">bedrock.ts</span>
      </div>
      <pre tabIndex={0} aria-label="Fragmento de ejemplo del enfoque de arquitectura">
        <code>
          {lines.map((line) => (
            <span className="code-line" key={line.n}>
              <span className="ln" aria-hidden="true">
                {line.n}
              </span>
              <span dangerouslySetInnerHTML={{ __html: line.html || " " }} />
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
