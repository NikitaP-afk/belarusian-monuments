import { useEffect, useRef, useState, type ReactNode } from "react";
import { sites, type SiteId } from "../data";

const tile = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><path d='M14 2 L26 14 L14 26 L2 14 Z' fill='none' stroke='black' stroke-width='2'/><path d='M14 8 L20 14 L14 20 L8 14 Z' fill='black'/><circle cx='1' cy='14' r='1.4' fill='black'/><circle cx='27' cy='14' r='1.4' fill='black'/></svg>`
);

/** Белорусский орнамент (рушник), цвет берётся из темы */
export function Ornament({ className = "", color = "var(--accent)" }: { className?: string; color?: string }) {
  return (
    <div
      className={`ornament ${className}`}
      aria-hidden
      style={{
        background: color,
        WebkitMaskImage: `url("data:image/svg+xml,${tile}")`,
        maskImage: `url("data:image/svg+xml,${tile}")`,
        WebkitMaskRepeat: "repeat-x",
        maskRepeat: "repeat-x",
        WebkitMaskSize: "auto 28px",
        maskSize: "auto 28px",
      }}
    />
  );
}

/** Плавное появление при прокрутке */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export const go = (id: SiteId | "") => `#/${id}`;

/** Верхнее меню — единое для всех сайтов, ссылки на все эпохи */
export function Header({ current }: { current: SiteId | "hub" }) {
  return (
    <header
      className="sticky top-0 z-40 border-b t-border backdrop-blur-md"
      style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
        <a href={go("")} className="flex items-center gap-2.5 shrink-0 group">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg t-accent-bg shadow-md group-hover:scale-110 transition"
            aria-hidden
          >
            ✦
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="font-display font-bold text-[15px] t-fg block">Памятники Беларуси</span>
            <span className="text-[11px] t-muted block">Главная · все эпохи</span>
          </span>
        </a>
        <nav className="flex-1 overflow-x-auto no-scrollbar">
          <ul className="flex gap-1.5 md:gap-2 md:justify-end min-w-max ml-auto">
            {sites.map((s) => {
              const active = s.id === current;
              return (
                <li key={s.id}>
                  <a
                    href={go(s.id)}
                    className={`block px-3 py-1.5 rounded-full text-sm whitespace-nowrap border transition ${
                      active ? "t-accent-bg border-transparent font-semibold" : "t-border t-fg hover:opacity-70"
                    }`}
                  >
                    <span className="opacity-70 mr-1.5 font-display">{s.num}</span>
                    {s.short}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ current }: { current: SiteId | "hub" }) {
  return (
    <footer className="t-bg2 border-t t-border mt-10">
      <Ornament className="opacity-60" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-display text-xl font-bold t-fg">Памятники Республики Беларусь</p>
          <p className="t-muted text-sm mt-2 leading-relaxed">
            Патриотический проект из пяти связанных сайтов. Каждый посвящён своей эпохе: от древних храмов Полоцка до современной Беларуси.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest t-accent font-semibold mb-3">Все сайты проекта</p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a href={go("")} className={`hover:underline ${current === "hub" ? "t-accent font-semibold" : "t-fg"}`}>
                ✦ Главная — путь по векам
              </a>
            </li>
            {sites.map((s) => (
              <li key={s.id}>
                <a href={go(s.id)} className={`hover:underline ${current === s.id ? "t-accent font-semibold" : "t-fg"}`}>
                  {s.num}. {s.title} <span className="t-muted">({s.years})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest t-accent font-semibold mb-3">Источники материалов</p>
          <p className="t-muted text-sm leading-relaxed">
            Фотографии, аудиозаписи и часть видео — Wikimedia Commons (свободные лицензии, авторы указаны на страницах файлов). Видео с высоты — Pexels.
          </p>
          <p className="t-muted text-xs mt-3">Помним. Гордимся. Сохраняем. 🇧🇾</p>
        </div>
      </div>
    </footer>
  );
}
