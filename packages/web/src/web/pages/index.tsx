import { type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Film,
  Sparkles,
  Wand2,
  Palette,
  Smartphone,
  Instagram,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Nav } from "../components/nav";
import { ReelMarquee } from "../components/reel-marquee";
import { useLang } from "../lib/i18n";

const WHATSAPP = "https://wa.me/558299817418";
const EMAIL = "mailto:majjorvfx@gmail.com";
const INSTAGRAM = "https://instagram.com/majjorvfx";

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span className="h-px w-8 bg-[var(--accent)]" />
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-soft)]">{children}</span>
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const { tr } = useLang();
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero-bg.png" alt="" className="h-full w-full object-cover opacity-60 animate-float-slow" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Eyebrow>{tr("hero.eyebrow")}</Eyebrow>
        </motion.div>

        <h1 className="max-w-4xl text-[13vw] font-bold leading-[0.92] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl">
          {[tr("hero.title1"), tr("hero.title2")].map((line, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.span>
          ))}
          <motion.span
            className="block bg-gradient-to-r from-[var(--accent-soft)] to-[var(--accent)] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.49, ease: [0.22, 1, 0.36, 1] }}
          >
            {tr("hero.title3")}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          {tr("hero.sub")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="group flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.03] glow-accent"
          >
            {tr("hero.cta1")}
            <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-soft)]"
          >
            <MessageCircle size={17} />
            {tr("hero.cta2")}
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-[var(--muted)]">
        {tr("hero.scroll")}
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const items = ["Video Editing", "Motion Design", "VFX", "Color Grading", "Reels & Shorts", "3D", "Compositing", "Storytelling"];
  const row = [...items, ...items];
  return (
    <div className="border-y border-border bg-[var(--surface)] py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-10 text-xl font-semibold tracking-tight text-[var(--muted)]">
            {it}
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- WORK ---------------- */
type Project = { title: string; cat: { pt: string; en: string }; img: string; span: string };
const projects: Project[] = [
  { title: "BETFUSION", cat: { pt: "Branding · Motion", en: "Branding · Motion" }, img: "/images/work-betfusion.png", span: "sm:col-span-2 lg:col-span-2 lg:row-span-2" },
  { title: "Reels & Shorts", cat: { pt: "Conteúdo Social", en: "Social Content" }, img: "/images/work-reels.png", span: "lg:col-span-1 lg:row-span-2" },
  { title: "VFX / Motions", cat: { pt: "VFX · Composição", en: "VFX · Compositing" }, img: "/images/work-vfx.png", span: "lg:col-span-1 lg:row-span-2" },
  { title: "Cotes", cat: { pt: "Clipe Musical", en: "Music Video" }, img: "/images/work-clipe.png", span: "sm:col-span-1 lg:col-span-2" },
  { title: "Shorts Series", cat: { pt: "Conteúdo Social", en: "Social Content" }, img: "/images/work-reels2.png", span: "sm:col-span-1 lg:col-span-2" },
];

function WorkCard({ p, i }: { p: Project; i: number }) {
  const { lang } = useLang();
  return (
    <Reveal delay={i * 0.06} className={`group min-h-[260px] ${p.span}`}>
      <a
        href="#contact"
        className="relative block h-full w-full overflow-hidden rounded-2xl border border-border bg-[var(--surface)]"
      >
        <img
          src={p.img}
          alt={p.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/5" />
        <div className="absolute inset-0 rounded-2xl ring-0 ring-inset ring-[var(--accent)] transition-all duration-300 group-hover:ring-2" />
        <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-soft)]">{p.cat[lang]}</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur transition-all group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

function Work() {
  const { tr } = useLang();
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <Reveal><Eyebrow>{tr("work.eyebrow")}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-5xl font-bold tracking-[-0.03em] sm:text-6xl">{tr("work.title")}</h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-[var(--muted)]">{tr("work.sub")}</p>
        </Reveal>
      </div>

      <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <WorkCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const services = [
  { icon: Film, title: { pt: "Edição & Montagem", en: "Editing & Cutting" }, desc: { pt: "Ritmo, storytelling e cortes precisos que seguram a atenção do começo ao fim.", en: "Rhythm, storytelling and precise cuts that hold attention start to finish." } },
  { icon: Sparkles, title: { pt: "Motion Design", en: "Motion Design" }, desc: { pt: "Animações, títulos e gráficos que dão vida e personalidade ao seu vídeo.", en: "Animations, titles and graphics that bring your video to life." } },
  { icon: Wand2, title: { pt: "VFX & Composição", en: "VFX & Compositing" }, desc: { pt: "Efeitos visuais, chroma, tracking e composição de nível cinematográfico.", en: "Visual effects, keying, tracking and cinematic compositing." } },
  { icon: Palette, title: { pt: "Color Grading", en: "Color Grading" }, desc: { pt: "Tratamento de cor que define o clima e eleva o acabamento final.", en: "Color treatment that sets the mood and elevates the final look." } },
  { icon: Smartphone, title: { pt: "Reels & Shorts", en: "Reels & Shorts" }, desc: { pt: "Conteúdo vertical de alto impacto, feito para performar nas redes.", en: "High-impact vertical content built to perform on social." } },
];

function Services() {
  const { tr, lang } = useLang();
  return (
    <section id="services" className="scroll-mt-24 border-y border-border bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-14 max-w-2xl">
          <Reveal><Eyebrow>{tr("services.eyebrow")}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-5xl font-bold tracking-[-0.03em] sm:text-6xl">{tr("services.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-[var(--muted)]">{tr("services.sub")}</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title.en} delay={i * 0.06}>
                <div className="group h-full bg-[var(--surface)] p-8 transition-colors hover:bg-[var(--surface-2)]">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-[var(--accent-soft)] transition-all group-hover:border-[var(--accent)] group-hover:text-[var(--accent-soft)] group-hover:glow-accent">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{s.title[lang]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.desc[lang]}</p>
                </div>
              </Reveal>
            );
          })}
          <Reveal delay={services.length * 0.06}>
            <a href="#contact" className="group flex h-full flex-col justify-between bg-[var(--accent)] p-8 text-white transition-colors">
              <ArrowUpRight size={24} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              <h3 className="mt-8 text-xl font-semibold leading-snug tracking-tight">{tr("nav.cta")}</h3>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STUDIO ---------------- */
const stats = [
  { value: "150+", key: "studio.stat1" },
  { value: "5+", key: "studio.stat2" },
  { value: "10M+", key: "studio.stat3" },
];

function Studio() {
  const { tr } = useLang();
  return (
    <section id="studio" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><Eyebrow>{tr("studio.eyebrow")}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-5xl font-bold tracking-[-0.03em] sm:text-6xl">{tr("studio.title")}</h2>
          </Reveal>
        </div>
        <div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-[var(--muted)]">{tr("studio.body")}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.key} delay={0.15 + i * 0.08}>
                <div>
                  <div className="text-4xl font-bold tracking-tight text-[var(--accent-soft)] sm:text-5xl">{s.value}</div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-[var(--muted)]">{tr(s.key)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const { tr } = useLang();
  const contacts = [
    { icon: MessageCircle, label: tr("contact.whatsapp"), sub: "+55 82 99817418", href: WHATSAPP },
    { icon: Mail, label: tr("contact.email"), sub: "majjorvfx@gmail.com", href: EMAIL },
    { icon: Instagram, label: tr("contact.instagram"), sub: "@majjorvfx", href: INSTAGRAM },
  ];
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="text-center">
          <Reveal className="flex justify-center"><Eyebrow>{tr("contact.eyebrow")}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto max-w-3xl text-5xl font-bold tracking-[-0.03em] text-balance sm:text-7xl">
              {tr("contact.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-lg text-lg text-[var(--muted)]">{tr("contact.sub")}</p>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.label} delay={0.15 + i * 0.08}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-background p-8 text-center transition-all hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--accent-soft)] transition-all group-hover:bg-[var(--accent)] group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <span className="text-sm font-semibold">{c.label}</span>
                  <span className="text-xs text-[var(--muted)]">{c.sub}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-[-0.04em]">MAJJOR</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span className="ml-2 text-sm text-[var(--muted)]">{tr("footer.tagline")}</span>
        </div>
        <p className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} MAJJOR. {tr("footer.rights")}
        </p>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <div className="grain min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <ReelMarquee />
        <Work />
        <Services />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
