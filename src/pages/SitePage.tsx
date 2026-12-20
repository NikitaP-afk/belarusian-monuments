import { useState } from "react";
import { sites, type Monument, type Site } from "../data";
import { AudioPlayer, BellRinger, Lightbox, Photo, VideoBlock } from "../components/Media";
import { Footer, Header, Ornament, Reveal, go } from "../components/Shell";

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function MonumentCard({ m, index, site }: { m: Monument; index: number; site: Site }) {
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<number | null>(null);
  const flip = index % 2 === 1;
  const osm = `https://www.openstreetmap.org/search?query=${encodeURIComponent(m.name.replace(/[«»]/g, "") + ", " + m.place)}`;

  return (
    <article id={m.id} className="scroll-mt-24">
      <Reveal>
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Галерея */}
          <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
            <div className="relative group rounded-3xl overflow-hidden shadow-2xl t-border border">
              <Photo
                file={m.photos[active].f}
                width={1280}
                alt={m.photos[active].cap}
                className="w-full aspect-[4/3] object-cover cursor-zoom-in transition duration-700 group-hover:scale-[1.03]"
                onClick={() => setBox(active)}
              />
              <span className="absolute top-4 left-4 t-accent-bg px-3.5 py-1.5 rounded-full text-sm font-semibold shadow-lg">{m.year}</span>
              <button
                onClick={() => setBox(active)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 text-white hover:bg-black/75 transition"
                aria-label="Увеличить"
              >
                ⤢
              </button>
              <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/75 to-transparent text-white text-sm">
                {m.photos[active].cap}
              </div>
            </div>
            {m.photos.length > 1 && (
              <div className="flex gap-3 mt-3">
                {m.photos.map((p, i) => (
                  <button
                    key={p.f}
                    onClick={() => setActive(i)}
                    className={`rounded-xl overflow-hidden border-2 transition w-24 h-16 sm:w-28 sm:h-20 ${
                      i === active ? "border-[var(--accent)] scale-100" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    aria-label={p.cap}
                  >
                    <Photo file={p.f} width={500} alt={p.cap} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Текст */}
          <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
            <p className="t-accent text-sm font-semibold tracking-wide flex items-center gap-1.5">
              <span aria-hidden>📍</span> {m.place}
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-bold t-fg mt-2 leading-tight">{m.name}</h3>
            <p className="t-muted mt-4 leading-relaxed text-[17px]">{m.text}</p>

            <ul className="mt-5 space-y-2">
              {m.facts.map((f) => (
                <li key={f} className="flex gap-2.5 t-fg text-[15px] leading-snug">
                  <span className="t-accent mt-0.5" aria-hidden>
                    ◆
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 items-center">
              <a
                href={osm}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full text-sm font-semibold border t-border t-fg hover:opacity-70 transition"
              >
                🗺 На карте
              </a>
              {m.related?.map((r) => {
                const target = sites.find((s) => s.id === r.to)!;
                return (
                  <a
                    key={r.label}
                    href={go(r.to)}
                    className="px-4 py-2 rounded-full text-sm font-semibold t-accent-bg hover:opacity-90 transition"
                    title={`Перейти на сайт «${target.title}»`}
                  >
                    {target.num} · {r.label} →
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
      {box !== null && <Lightbox photos={m.photos} index={box} onClose={() => setBox(null)} onChange={(i) => { setBox(i); setActive(i); }} />}
      <span className="hidden">{site.id}</span>
    </article>
  );
}

export default function SitePage({ site }: { site: Site }) {
  const idx = sites.findIndex((s) => s.id === site.id);
  const prev = idx > 0 ? sites[idx - 1] : null;
  const next = idx < sites.length - 1 ? sites[idx + 1] : null;

  return (
    <div className="t-root" style={site.theme as React.CSSProperties}>
      <Header current={site.id} />

      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-end overflow-hidden">
        <Photo file={site.hero} width={1920} alt={site.title} eager className="absolute inset-0 w-full h-full object-cover kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[color-mix(in_srgb,var(--bg)_45%,transparent)] to-black/35" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 pb-14 pt-32 w-full">
          <p className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-[0.25em] t-accent font-semibold">
            <span className="w-8 h-px bg-current" /> Сайт {site.num} из V
          </p>
          <h1 className="font-display font-extrabold mt-3 leading-[1.02] t-fg text-5xl sm:text-6xl md:text-8xl">{site.years}</h1>
          <h2 className="font-display text-2xl md:text-4xl mt-4 t-accent2 max-w-3xl leading-snug">{site.title}</h2>
          <p className="t-fg opacity-90 mt-4 text-lg md:text-xl max-w-3xl">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => window.dispatchEvent(new Event("toggle-site-audio"))}
              className="t-accent-bg px-6 py-3 rounded-full font-semibold shadow-xl hover:scale-105 transition flex items-center gap-2"
            >
              ♪ Включить музыку эпохи
            </button>
            <button onClick={() => scrollToId("monuments")} className="px-6 py-3 rounded-full font-semibold border t-border t-fg backdrop-blur hover:opacity-70 transition">
              Смотреть памятники ↓
            </button>
            <button onClick={() => scrollToId("video")} className="px-6 py-3 rounded-full font-semibold border t-border t-fg backdrop-blur hover:opacity-70 transition">
              ▶ Видео
            </button>
          </div>
        </div>
      </section>

      <Ornament />

      {/* ВВЕДЕНИЕ + ХРОНОЛОГИЯ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">О периоде</p>
            <p className="font-display text-2xl md:text-3xl t-fg mt-3 leading-snug">{site.intro}</p>
          </Reveal>
          <Reveal className="lg:col-span-3" delay={120}>
            <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold mb-4">Хронология</p>
            <ol className="relative border-l-2 t-border ml-2 space-y-5">
              {site.events.map((e) => (
                <li key={e.year + e.text} className="pl-6 relative">
                  <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full t-accent-bg ring-4 ring-[var(--bg)]" />
                  <p className="font-display text-xl font-bold t-accent">{e.year}</p>
                  <p className="t-fg">{e.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ПАМЯТНИКИ */}
      <section id="monuments" className="t-bg2 py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">Галерея памятников</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold t-fg mt-2">Что сохранила эпоха</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.monuments.map((m) => (
                <button
                  key={m.id}
                  onClick={() => scrollToId(m.id)}
                  className="px-3.5 py-1.5 rounded-full text-sm border t-border t-fg hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition"
                >
                  {m.name.replace(/Мемориальный комплекс |Мемориальный/, "")}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 space-y-20 md:space-y-28">
            {site.monuments.map((m, i) => (
              <MonumentCard key={m.id} m={m} index={i} site={site} />
            ))}
          </div>
        </div>
      </section>

      {site.id === "s4" && (
        <section className="max-w-5xl mx-auto px-4 md:px-6 pt-16">
          <Reveal>
            <BellRinger />
          </Reveal>
        </section>
      )}

      {/* ВИДЕО */}
      <section id="video" className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-24 scroll-mt-16">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">Видео</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold t-fg mt-2 mb-8">Увидеть своими глазами</h2>
          <VideoBlock {...site.video} />
        </Reveal>
      </section>

      <Ornament />

      {/* ПЕРЕХОДЫ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">Дальше по маршруту</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold t-fg mt-2 mb-8">Другие эпохи — другие сайты</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[prev && { s: prev, dir: "← Предыдущая эпоха" }, next && { s: next, dir: "Следующая эпоха →" }]
            .filter(Boolean)
            .map((x) => {
              const { s, dir } = x as { s: Site; dir: string };
              return (
                <a key={s.id} href={go(s.id)} className="group relative rounded-3xl overflow-hidden min-h-[220px] flex items-end border t-border shadow-xl">
                  <Photo file={s.cardImg} width={960} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="relative p-6 text-white">
                    <p className="text-xs uppercase tracking-widest opacity-80">{dir}</p>
                    <p className="font-display text-3xl font-bold mt-1">{s.years}</p>
                    <p className="opacity-90">{s.title}</p>
                  </div>
                </a>
              );
            })}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={go("")} className="t-accent-bg px-6 py-3 rounded-full font-semibold hover:opacity-90 transition">
            ✦ На главную — все эпохи
          </a>
          {sites
            .filter((s) => s.id !== site.id)
            .map((s) => (
              <a key={s.id} href={go(s.id)} className="px-5 py-3 rounded-full border t-border t-fg hover:opacity-70 transition text-sm font-semibold">
                {s.num} · {s.years}
              </a>
            ))}
        </div>
      </section>

      <Footer current={site.id} />
      <div className="h-24" />
      <AudioPlayer key={site.id} file={site.audio.f} title={site.audio.title} note={site.audio.note} />
    </div>
  );
}
