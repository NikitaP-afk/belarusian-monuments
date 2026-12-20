import { useEffect, useRef, useState } from "react";
import { commons } from "../data";

/* ───────── Фото с запасным вариантом ───────── */
export function Photo({
  file,
  width = 1280,
  alt,
  className = "",
  onClick,
  eager,
}: {
  file: string;
  width?: number;
  alt: string;
  className?: string;
  onClick?: () => void;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-stone-700 to-stone-900 text-stone-300 text-sm p-4 text-center ${className}`}
        onClick={onClick}
      >
        {alt}
      </div>
    );
  }
  return (
    <img
      src={commons(file, width)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
    />
  );
}

/* ───────── Лайтбокс ───────── */
export function Lightbox({
  photos,
  index,
  onClose,
  onChange,
}: {
  photos: { f: string; cap: string }[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % photos.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, photos.length, onClose, onChange]);

  const p = photos[index];
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl"
        onClick={onClose}
        aria-label="Закрыть"
      >
        ×
      </button>
      {photos.length > 1 && (
        <>
          <button
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white text-2xl"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index - 1 + photos.length) % photos.length);
            }}
            aria-label="Назад"
          >
            ‹
          </button>
          <button
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white text-2xl"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index + 1) % photos.length);
            }}
            aria-label="Вперёд"
          >
            ›
          </button>
        </>
      )}
      <div className="max-w-6xl w-full flex-1 min-h-0 flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <Photo file={p.f} width={1920} alt={p.cap} className="max-h-full max-w-full object-contain rounded-lg shadow-2xl" eager />
      </div>
      <p className="mt-3 text-white/90 text-center text-sm md:text-base" onClick={(e) => e.stopPropagation()}>
        {p.cap} <span className="text-white/50">· {index + 1}/{photos.length}</span>
      </p>
    </div>
  );
}

/* ───────── Аудиоплеер ───────── */
export function AudioPlayer({ file, title, note }: { file: string; title: string; note: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [vol, setVol] = useState(0.7);
  const [open, setOpen] = useState(true);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    const a = ref.current;
    if (a) a.volume = vol;
  }, [vol]);

  useEffect(() => {
    // остановка звука при смене страницы
    const a = ref.current;
    return () => {
      a?.pause();
    };
  }, []);

  // внешняя команда «включить музыку»
  useEffect(() => {
    const h = () => toggle();
    window.addEventListener("toggle-site-audio", h);
    return () => window.removeEventListener("toggle-site-audio", h);
  });

  const toggle = async () => {
    const a = ref.current;
    if (!a) return;
    setOpen(true);
    if (a.paused) {
      try {
        setLoading(true);
        await a.play();
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    } else {
      a.pause();
    }
  };

  const fmt = (t: number) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");

  return (
    <div className="fixed z-50 bottom-3 right-3 left-3 sm:left-auto sm:w-[380px]">
      <audio
        ref={ref}
        src={commons(file)}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setError(true)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
      />
      <div className="t-card t-border border rounded-2xl shadow-2xl backdrop-blur p-3 flex items-start gap-3">
        <button
          onClick={toggle}
          className="t-accent-bg shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg hover:scale-105 transition"
          aria-label={playing ? "Пауза" : "Играть"}
        >
          {loading ? <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" /> : playing ? "❚❚" : "▶"}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] uppercase tracking-widest t-accent font-semibold">
              {playing && <span className="eq mr-1.5"><i /><i /><i /></span>}
              Звук эпохи
            </p>
            <button onClick={() => setOpen(!open)} className="t-muted text-xs hover:opacity-70">
              {open ? "свернуть" : "развернуть"}
            </button>
          </div>
          <p className="t-fg text-sm font-medium leading-snug truncate">{title}</p>
          {open && (
            <>
              <p className="t-muted text-xs mt-1 leading-snug">{note}</p>
              {error ? (
                <p className="text-xs mt-2 text-red-500">
                  Не удалось воспроизвести файл. Попробуйте браузер Chrome или Firefox (формат OGG).
                </p>
              ) : (
                <div className="mt-2 flex items-center gap-2">
                  <span className="t-muted text-[11px] tabular-nums w-[70px]">
                    {fmt(cur)} / {fmt(dur)}
                  </span>
                  <span className="t-muted text-xs">🔊</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={vol}
                    onChange={(e) => setVol(parseFloat(e.target.value))}
                    className="flex-1 accent-[var(--accent)]"
                    aria-label="Громкость"
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────── Видео ───────── */
export function VideoBlock({
  src,
  poster,
  type,
  title,
  caption,
}: {
  src: string;
  poster: string;
  type: string;
  title: string;
  caption: string;
}) {
  return (
    <figure className="t-border border rounded-3xl overflow-hidden shadow-2xl t-card">
      <video
        controls
        preload="none"
        poster={poster}
        playsInline
        className="w-full aspect-video bg-black"
      >
        <source src={src} type={type} />
        Ваш браузер не поддерживает воспроизведение видео.
      </video>
      <figcaption className="p-4 md:p-5">
        <p className="font-display text-lg t-fg">{title}</p>
        <p className="t-muted text-sm mt-1">{caption}</p>
      </figcaption>
    </figure>
  );
}

/* ───────── Колокол (синтез звука) ───────── */
export function BellRinger() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [auto, setAuto] = useState(false);
  const [count, setCount] = useState(0);

  const strike = () => {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctxRef.current) ctxRef.current = new Ctx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    const base = 196; // соль малой октавы
    const partials: [number, number, number][] = [
      [0.5, 0.5, 7],
      [1, 1, 6],
      [1.2, 0.45, 4.5],
      [1.5, 0.3, 4],
      [2, 0.45, 3.5],
      [2.76, 0.28, 2.8],
      [4.07, 0.15, 2],
      [5.4, 0.1, 1.4],
    ];
    const master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    partials.forEach(([ratio, amp, decay]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = base * ratio;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      o.connect(g);
      g.connect(master);
      o.start(now);
      o.stop(now + decay + 0.1);
    });
    setCount((c) => c + 1);
  };

  useEffect(() => {
    if (!auto) return;
    strike();
    const id = setInterval(strike, 30000);
    return () => clearInterval(id);
  }, [auto]);

  useEffect(() => {
    return () => {
      ctxRef.current?.close();
    };
  }, []);

  return (
    <div className="t-card t-border border rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
      <div className="text-7xl select-none bell-swing" key={count} aria-hidden>
        🔔
      </div>
      <div className="flex-1 text-center md:text-left">
        <h3 className="font-display text-2xl t-fg">Колокола Хатыни</h3>
        <p className="t-muted mt-2 max-w-2xl">
          На мемориале «Хатынь» колокола звучат каждые 30 секунд — как напоминание о каждом, кто не вернулся. Прислушайтесь: ударьте в колокол
          или включите звон каждые полминуты. Звук синтезирован в браузере.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
          <button onClick={strike} className="t-accent-bg px-5 py-2.5 rounded-full font-semibold hover:opacity-90 transition">
            Ударить в колокол
          </button>
          <button
            onClick={() => setAuto(!auto)}
            className={`px-5 py-2.5 rounded-full font-semibold border t-border t-fg hover:opacity-80 transition ${auto ? "bg-white/10" : ""}`}
          >
            {auto ? "Остановить звон" : "Звон каждые 30 секунд"}
          </button>
        </div>
      </div>
    </div>
  );
}
