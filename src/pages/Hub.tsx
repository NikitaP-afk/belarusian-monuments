import { commons, sites } from "../data";
import { AudioPlayer, Photo } from "../components/Media";
import { Footer, Header, Ornament, Reveal, go } from "../components/Shell";

const theme = {
  "--bg": "#fbf5e9",
  "--bg2": "#f1e7d2",
  "--fg": "#2b1a14",
  "--muted": "#6f5a4c",
  "--card": "#fffaf0",
  "--accent": "#c8313e",
  "--accent2": "#2f7d47",
  "--accent-fg": "#ffffff",
  "--border": "rgba(200,49,62,.28)",
} as React.CSSProperties;

export default function Hub() {
  const total = sites.reduce((n, s) => n + s.monuments.length, 0);
  return (
    <div className="t-root" style={theme}>
      <Header current="hub" />

      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden text-white">
        <Photo file="Комплекс_Мирского_замка.JPG" width={1920} alt="Мирский замок" eager className="absolute inset-0 w-full h-full object-cover kenburns" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-28 w-full">
          <div className="flex items-center gap-1 mb-6" aria-hidden>
            <span className="w-14 h-2 rounded bg-[#c8313e]" />
            <span className="w-14 h-2 rounded bg-[#2f9e57]" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/80">Патриотический проект</p>
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-8xl leading-[1.02] mt-3 max-w-4xl">
            Памятники <br />
            <span className="text-[#ff8a93]">Республики Беларусь</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mt-6 max-w-2xl leading-relaxed">
            Пять сайтов — пять эпох. От Полоцкой Софии XI века до Национальной библиотеки XXI века: путешествие сквозь тысячелетие истории.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={go("s1")} className="t-accent-bg px-7 py-3.5 rounded-full font-semibold shadow-xl hover:scale-105 transition">
              Начать путешествие →
            </a>
            <button
              onClick={() => document.getElementById("film")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full font-semibold border border-white/60 hover:bg-white/15 backdrop-blur transition"
            >
              ▶ Фильм о Беларуси
            </button>
            <button
              onClick={() => window.dispatchEvent(new Event("toggle-site-audio"))}
              className="px-7 py-3.5 rounded-full font-semibold border border-white/60 hover:bg-white/15 backdrop-blur transition"
            >
              ♪ Гимн
            </button>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-4 max-w-xl">
            {[
              [String(sites.length), "эпох"],
              [String(total), "памятников"],
              ["1000+", "лет истории"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl md:text-5xl font-bold">{n}</dt>
                <dd className="text-white/75 text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Ornament />

      {/* ЭПОХИ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <Reveal className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">Карта путешествия</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold t-fg mt-2">Выберите эпоху</h2>
          <p className="t-muted text-lg mt-4">
            Каждый сайт посвящён своему периоду и имеет собственный облик, музыку и видео. Между собой они связаны: в карточках памятников — ссылки на «соседние» эпохи.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {sites.map((s, i) => (
            <Reveal key={s.id} delay={60}>
              <a
                href={go(s.id)}
                className="group relative grid md:grid-cols-12 rounded-3xl overflow-hidden border t-border shadow-xl hover:shadow-2xl transition"
                style={s.theme as React.CSSProperties}
              >
                <div className={`md:col-span-5 relative min-h-[240px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Photo file={s.cardImg} width={960} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <span className="absolute top-4 left-4 w-14 h-14 rounded-full flex items-center justify-center font-display text-2xl font-bold t-accent-bg shadow-lg">
                    {s.num}
                  </span>
                </div>
                <div className="md:col-span-7 p-7 md:p-10 t-card flex flex-col justify-center">
                  <p className="font-display text-4xl md:text-5xl font-extrabold t-accent">{s.years}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold t-fg mt-2">{s.title}</h3>
                  <p className="t-muted mt-3 leading-relaxed">{s.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.monuments.map((m) => (
                      <li key={m.id} className="text-xs px-2.5 py-1 rounded-full border t-border t-fg">
                        {m.name.replace(/Мемориальный комплекс /, "")}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 t-accent font-semibold group-hover:translate-x-1 transition w-fit">Открыть сайт «{s.short}» →</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ФИЛЬМ */}
      <section id="film" className="t-bg2 py-16 md:py-24 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] t-accent font-semibold">Видео</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold t-fg mt-2 mb-3">Беларусь за четыре минуты</h2>
            <p className="t-muted mb-8">Познакомьтесь со страной, прежде чем отправиться в путь по эпохам.</p>
            <figure className="t-card t-border border rounded-3xl overflow-hidden shadow-2xl">
              <video
                controls
                preload="none"
                playsInline
                className="w-full aspect-video bg-black"
                poster={commons("Комплекс_Мирского_замка.JPG", 1280)}
              >
                <source src={commons("Learn about Belarus in 4 min 2019.webm")} type="video/webm" />
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
              <figcaption className="p-4 md:p-5 t-muted text-sm">
                «Learn about Belarus in 4 min» — Wikimedia Commons (свободная лицензия). Файл большой — загрузка начнётся после нажатия «Play».
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ПРО ПРОЕКТ */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["📷", "Фото", "Реальные фотографии памятников — с увеличением и галереей в каждой карточке."],
              ["🎬", "Видео", "На каждом сайте — видео: съёмка с дрона и документальный фильм о стране."],
              ["🔊", "Звук", "Музыка своей эпохи: от знаменного распева до «Священной войны» и гимна."],
            ].map(([i, t, d]) => (
              <div key={t} className="t-card t-border border rounded-3xl p-7 shadow-lg">
                <div className="text-4xl">{i}</div>
                <h3 className="font-display text-2xl font-bold t-fg mt-3">{t}</h3>
                <p className="t-muted mt-2 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={80}>
          <blockquote className="mt-16 text-center max-w-3xl mx-auto">
            <p className="font-display text-2xl md:text-4xl t-fg leading-snug">
              «Народ, не помнящий своего прошлого, не имеет будущего»
            </p>
            <p className="t-muted mt-3 text-sm">Помним. Гордимся. Сохраняем.</p>
          </blockquote>
        </Reveal>
      </section>

      <Footer current="hub" />
      <div className="h-24" />
      <AudioPlayer
        file="My Belarusy instrumental.ogg"
        title="«Мы, беларусы» — Государственный гимн (инструментальная версия)"
        note="Нажмите ▶, чтобы включить фоновую музыку. Браузеры не запускают звук сами."
      />
    </div>
  );
}
