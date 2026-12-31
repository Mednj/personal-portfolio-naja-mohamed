import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { Cue } from "../data/guard";
import { guard } from "../data/guard";
import type { Language } from "../data/portfolio";
import { prefersReducedMotion } from "../lib/motion";

type SafariVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const at = (starts: readonly (readonly [number, ...unknown[]])[], time: number) => starts.reduce((found, [start], i) => (time >= start ? i : found), 0);

export type Film = {
  /** The light file for phones, then the full one. */
  small: string;
  full: string;
  poster: string;
  length: number;
  chapters: Cue[];
  lines: Cue[];
  text: { label: string; time: string; intro: string };
};

/**
 * A project's film. Nothing is downloaded before the visitor comes near it. It then plays muted
 * while it is on screen, and one button starts it again with its voice.
 */
export function ProjectFilm({ film, language }: { film: Film; language: Language }) {
  const { chapters, lines, length, poster } = film;
  const t = { ...guard[language].film, ...film.text };
  const video = useRef<SafariVideo>(null);
  const track = useRef<HTMLOListElement>(null);
  const stoppedByUser = useRef(false);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [line, setLine] = useState(0);

  const load = () => {
    // The phone version is lighter and sharp enough up to a 640 px wide frame on a dense screen.
    const file = window.matchMedia("(max-width: 700px)").matches ? film.small : film.full;
    if (!video.current || video.current.src) return;
    video.current.src = file;
    setSrc(file);
  };

  const play = () => {
    load();
    // A browser may refuse to start without a click: the poster and its button then stay.
    video.current?.play().catch(() => {});
  };

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    node.muted = true;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (prefersReducedMotion() || saving) stoppedByUser.current = true;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || stoppedByUser.current) return;
        load();
        near.disconnect();
      },
      { rootMargin: "500px 0px" },
    );
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          if (!stoppedByUser.current && !node.ended) play();
        } else if (!document.fullscreenElement) node.pause();
      },
      { threshold: [0, 0.5] },
    );
    near.observe(node);
    visible.observe(node);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  // The bar follows the picture frame by frame, with a transform only. It stops with the film.
  const paint = () => {
    const time = video.current?.currentTime ?? 0;
    chapters.forEach(([start], i) => {
      const end = chapters[i + 1]?.[0] ?? length;
      const fill = track.current?.children[i]?.querySelector("i");
      if (fill) fill.style.transform = `scaleX(${Math.max(0, Math.min(1, (time - start) / (end - start)))})`;
    });
    setChapter(at(chapters, time));
    setLine(at(lines, time));
  };
  useEffect(() => {
    if (!playing) return;
    let id = requestAnimationFrame(function step() {
      paint();
      id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [playing]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    stoppedByUser.current = !node.paused;
    if (node.paused) play();
    else node.pause();
  };
  const withSound = () => {
    const node = video.current;
    if (!node) return;
    node.muted = false;
    node.currentTime = 0;
    stoppedByUser.current = false;
    play();
  };
  const goTo = (start: number) => {
    const node = video.current;
    if (!node) return;
    load();
    node.currentTime = start;
    stoppedByUser.current = false;
    play();
  };
  const fullscreen = () => {
    const node = video.current;
    if (!node) return;
    if (node.requestFullscreen) void node.requestFullscreen().catch(() => {});
    else node.webkitEnterFullscreen?.();
  };

  const index = language === "fr" ? 1 : 2;
  return (
    <figure className="film" aria-label={t.label}>
      <div className="film-frame">
        <video
          ref={video}
          poster={poster}
          width={1920}
          height={1080}
          playsInline
          preload="auto"
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => (stoppedByUser.current = true)}
          onSeeked={paint}
          onVolumeChange={(e) => setSound(!e.currentTarget.muted)}
          data-ready={Boolean(src)}
        />
      </div>
      <figcaption>
        <div className="film-bar">
          <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <ol ref={track}>
            {chapters.map((item, i) => (
              <li key={item[0]} style={{ flexGrow: (chapters[i + 1]?.[0] ?? length) - item[0] } as CSSProperties} data-current={started && i === chapter}>
                <button type="button" onClick={() => goTo(item[0])} aria-label={`${t.chapter} : ${item[index]}`} aria-current={started && i === chapter}>
                  <span>
                    <i />
                  </span>
                  <b>{item[index]}</b>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => video.current && (video.current.muted = sound)} aria-label={sound ? t.mute : t.unmute}>
            {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button type="button" onClick={fullscreen} aria-label={t.full}>
            <Maximize size={20} />
          </button>
        </div>
        <p className="film-line" data-lang={language}>
          {started ? lines[line][index] : t.intro}
        </p>
      </figcaption>
      {!sound && (
        <button type="button" className="film-sound" onClick={withSound}>
          <Volume2 size={20} aria-hidden="true" />
          {t.sound}
          <small>{t.time}</small>
        </button>
      )}
    </figure>
  );
}
