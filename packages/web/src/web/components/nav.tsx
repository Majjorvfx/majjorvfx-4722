import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useLang } from "../lib/i18n";

const links = [
  { href: "#work", key: "nav.work" },
  { href: "#services", key: "nav.services" },
  { href: "#studio", key: "nav.studio" },
  { href: "#contact", key: "nav.contact" },
];

export function Nav() {
  const { lang, setLang, tr } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
          scrolled
            ? "mt-3 rounded-2xl border border-border bg-background/70 py-3 backdrop-blur-xl"
            : "py-5"
        }`}
        style={scrolled ? { boxShadow: "0 8px 40px -12px rgba(0,0,0,0.6)" } : undefined}
      >
        <a href="#top" className="group flex items-center gap-2">
          <span className="text-lg font-bold tracking-[-0.04em]">MAJJOR</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-all duration-300 group-hover:scale-150" />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-foreground"
            >
              {tr(l.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-border p-0.5 text-xs font-semibold">
            {(["pt", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  lang === l ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.03] sm:block"
          >
            {tr("nav.cta")}
          </a>
          <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-3 mt-2 rounded-2xl border border-border bg-background/95 p-5 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-[var(--muted)] hover:text-foreground"
              >
                {tr(l.key)}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
