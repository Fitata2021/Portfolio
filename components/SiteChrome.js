"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, profile } from "@/lib/profile";

const icons = {
  inicio: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
    </svg>
  ),
  "sobre-mi": (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5z" />
    </svg>
  ),
  proyectos: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M3 6h8l2 2h8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  contacto: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M3 6h18v12H3zm2 2 7 5 7-5v8H5z" />
    </svg>
  ),
};

export function SiteChrome({ children }) {
  const pathname = usePathname();
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);
  const onCv = pathname === "/cv";

  useEffect(() => {
    if (onCv) return undefined;
    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onCv]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hrefFor = (id) => (pathname === "/" ? `#${id}` : `/#${id}`);
  const current = onCv ? "" : active;

  const close = () => setOpen(false);

  return (
    <div className="ide">
      <a className="skip" href={onCv ? "#cv" : "#contenido"}>
        Saltar al contenido
      </a>
      <nav className="activity" aria-label="Atajos">
        {["inicio", "sobre-mi", "proyectos", "contacto"].map((id) => (
          <a
            key={id}
            href={hrefFor(id)}
            aria-label={nav.find((item) => item.id === id)?.label}
            aria-current={current === id ? "true" : undefined}
            onClick={close}
          >
            {icons[id]}
          </a>
        ))}
      </nav>
      <nav className={`explorer${open ? " is-open" : ""}`} id="explorer" aria-label="Secciones">
        <p className="explorer-label">EXPLORER</p>
        {nav.map((item) => (
          <a
            key={item.id}
            href={hrefFor(item.id)}
            aria-current={current === item.id ? "true" : undefined}
            onClick={close}
          >
            {item.label}
            <small>{item.file}</small>
          </a>
        ))}
        <a href="/cv" aria-current={onCv ? "page" : undefined} onClick={close}>
          Currículum
          <small>cv.md</small>
        </a>
      </nav>
      <div className="editor">
        <div className="tabs">
          <div className="tablist" role="navigation" aria-label="Archivos abiertos">
            {(onCv ? [{ id: "cv", label: "Currículum", file: "cv.md" }] : nav).map((item) =>
              onCv ? (
                <a key={item.id} href="/cv" aria-current="page">
                  {item.file}
                </a>
              ) : (
                <a
                  key={item.id}
                  href={hrefFor(item.id)}
                  aria-current={current === item.id ? "true" : undefined}
                  onClick={close}
                >
                  {item.file}
                </a>
              )
            )}
          </div>
          <button
            className="menu"
            type="button"
            aria-expanded={open}
            aria-controls="explorer"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
        {children}
      </div>
      <footer className="statusbar">
        <p>
          <span className="dot" aria-hidden="true" />
          <span>{profile.availability}</span>
        </p>
        <p>UTF-8 · Tokyo Night · CDF</p>
      </footer>
    </div>
  );
}
