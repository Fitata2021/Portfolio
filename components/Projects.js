"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projects } from "@/lib/profile";

const SAMPLE_VIDEO_ID = "onkwDegVeo8";
const SILENT_PREVIEW_SECONDS = 10;

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!window.__ytApi) {
    window.__ytApi = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();
        resolve(window.YT);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    });
  }
  return window.__ytApi;
}

function restartSilent(player) {
  if (!player?.mute) return;
  player.mute();
  player.seekTo(0, true);
  player.playVideo();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const remainder = total % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

export function Projects() {
  const players = useRef([]);
  const soundedIndex = useRef(null);
  const expandedRef = useRef(null);
  const seekingRef = useRef(false);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState({ current: 0, duration: 0 });

  useEffect(() => {
    let active = true;

    loadYouTubeApi().then((YT) => {
      if (!active || !YT) return;
      projects.forEach((_, index) => {
        players.current[index] = new YT.Player(`yt-project-${index}`, {
          videoId: SAMPLE_VIDEO_ID,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            fs: 0,
            disablekb: 1,
          },
          events: {
            onReady: (event) => {
              restartSilent(event.target);
            },
            onStateChange: (event) => {
              if (expandedRef.current === index) {
                if (event.data === YT.PlayerState.PLAYING) setPlaying(true);
                if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
                  setPlaying(false);
                }
              }
              if (event.data !== YT.PlayerState.ENDED) return;
              if (expandedRef.current === index) {
                soundedIndex.current = null;
                return;
              }
              if (soundedIndex.current === index) soundedIndex.current = null;
              restartSilent(event.target);
            },
          },
        });
      });
    });

    const preview = window.setInterval(() => {
      const expanded = expandedRef.current;
      if (expanded !== null && !seekingRef.current) {
        const player = players.current[expanded];
        try {
          const duration = player?.getDuration?.() || 0;
          const current = player?.getCurrentTime?.() || 0;
          if (duration > 0) {
            setProgress((previous) =>
              Math.abs(previous.current - current) < 0.25 && previous.duration === duration
                ? previous
                : { current, duration },
            );
          }
        } catch {
          /* The player is not ready yet. */
        }
      }

      players.current.forEach((player, index) => {
        if (!player?.getCurrentTime || index === soundedIndex.current) return;
        if (expanded !== null) return;
        try {
          if (player.getCurrentTime() >= SILENT_PREVIEW_SECONDS) restartSilent(player);
        } catch {
          /* The player is not ready yet. */
        }
      });
    }, 250);

    return () => {
      active = false;
      window.clearInterval(preview);
      players.current.forEach((player) => {
        try {
          player?.destroy?.();
        } catch {
          /* The player may not have finished loading. */
        }
      });
      players.current = [];
      soundedIndex.current = null;
    };
  }, []);

  function playFromStart(index) {
    expandedRef.current = index;
    soundedIndex.current = index;
    setExpandedIndex(index);
    setPlaying(true);
    setProgress({ current: 0, duration: 0 });
    players.current.forEach((player, playerIndex) => {
      if (!player?.seekTo) return;
      if (playerIndex === index) {
        player.seekTo(0, true);
        player.unMute();
        player.playVideo();
        return;
      }
      player.mute();
      player.pauseVideo();
    });
  }

  useLayoutEffect(() => {
    if (expandedIndex === null) return;
    const section = document.getElementById("proyectos");
    if (!section) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    section.scrollIntoView({ behavior, block: "start" });
  }, [expandedIndex]);

  function backToProjects() {
    expandedRef.current = null;
    soundedIndex.current = null;
    seekingRef.current = false;
    setExpandedIndex(null);
    setPlaying(false);
    setProgress({ current: 0, duration: 0 });
    players.current.forEach((player) => restartSilent(player));
  }

  function seekVideo(seconds) {
    const index = expandedRef.current;
    const player = players.current[index];
    if (!player?.seekTo) return;
    soundedIndex.current = index;
    player.unMute();
    player.seekTo(seconds, true);
    player.playVideo();
    setPlaying(true);
    setProgress((previous) => ({ ...previous, current: seconds }));
  }

  function togglePlayback() {
    const index = expandedRef.current;
    const player = players.current[index];
    if (!player?.pauseVideo) return;
    if (playing) {
      player.pauseVideo();
      setPlaying(false);
      return;
    }
    soundedIndex.current = index;
    player.unMute();
    player.playVideo();
    setPlaying(true);
  }

  return (
    <section className="section" id="proyectos" aria-labelledby="titulo-proyectos">
      <div className="section-head">
        <h2 id="titulo-proyectos">Proyectos Destacados</h2>
      </div>
      <div className={`projects${expandedIndex !== null ? " is-expanded" : ""}`}>
        {projects.map((project, index) => (
          <div
            className="project-slot"
            key={project.title}
            hidden={expandedIndex !== null && expandedIndex !== index}
          >
          <p className="index">{String(index + 1).padStart(2, "0")}</p>
          <article
            className={`panel project${expandedIndex === index ? " is-expanded" : ""}`}
          >
            <div className="project-media" aria-hidden="true">
              <div id={`yt-project-${index}`} />
            </div>
            <h3>{project.title}</h3>
            <div className="project-curtain">
              <p>{project.description}</p>
              <ul className="badges">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            {expandedIndex === index && (
              <div className="project-progress">
                <span>{formatTime(progress.current)}</span>
                <input
                  type="range"
                  min="0"
                  max={progress.duration || 0}
                  step="0.1"
                  value={Math.min(progress.current, progress.duration || 0)}
                  disabled={!progress.duration}
                  aria-label={`Posición de ${project.title}`}
                  aria-valuetext={`${formatTime(progress.current)} de ${formatTime(progress.duration)}`}
                  style={{ "--fill": `${progress.duration ? (progress.current / progress.duration) * 100 : 0}%` }}
                  onPointerDown={() => {
                    seekingRef.current = true;
                  }}
                  onPointerUp={() => {
                    seekingRef.current = false;
                  }}
                  onPointerCancel={() => {
                    seekingRef.current = false;
                  }}
                  onInput={(event) => seekVideo(Number(event.target.value))}
                />
                <span>{formatTime(progress.duration)}</span>
              </div>
            )}
            <div className="project-controls">
              {expandedIndex === index ? (
                <>
                  <button
                    className="project-play"
                    type="button"
                    aria-label={playing ? `Pausar ${project.title}` : `Reproducir ${project.title}`}
                    onClick={togglePlayback}
                  >
                    {playing ? (
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path fill="currentColor" d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>
                  <button className="project-back" type="button" onClick={backToProjects}>
                    Volver a proyectos
                  </button>
                </>
              ) : (
                <button
                  className="project-play"
                  type="button"
                  aria-label={`Reproducir ${project.title} desde el inicio`}
                  onClick={() => playFromStart(index)}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path fill="currentColor" d="M8 5v14l11-7z" />
                  </svg>
                </button>
              )}
            </div>
          </article>
          <a className="project-repo" href={project.repo} target="_blank" rel="noreferrer">
            Ver Repositorio
          </a>
          </div>
        ))}
      </div>
    </section>
  );
}
