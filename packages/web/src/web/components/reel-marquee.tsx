import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { useReels } from "../queries/reels";
import { useLang } from "../lib/i18n";

type Reel = {
  id: number;
  title: string;
  category: string;
  orientation: string;
  kind: string;
  src: string;
  poster?: string | null;
};

/** Converte links do YouTube / Vimeo / Drive em URL de embed com autoplay mudo */
export function toEmbedUrl(raw: string) {
  const url = raw.trim();
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) {
    const id = yt[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&rel=0`;
  }
  const vi = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vi) {
    return `https://player.vimeo.com/video/${vi[1]}?autoplay=1&muted=1&loop=1&background=1`;
  }
  const gd = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (gd) {
    return `https://drive.google.com/file/d/${gd[1]}/preview`;
  }
  return url;
}

function VideoCard({ reel }: { reel: Reel }) {
  const ref = useRef<HTMLVideoElement>(null);
  const vertical = reel.orientation === "vertical";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const box = vertical ? "w-[230px] sm:w-[270px] aspect-[9/16]" : "w-[420px] sm:w-[520px] aspect-video";

  return (
    <div
      className={`group relative shrink-0 overflow-hidden rounded-2xl border border-border bg-[var(--surface)] ${box}`}
    >
      {reel.kind === "embed" ? (
        <iframe
          src={toEmbedUrl(reel.src)}
          title={reel.title}
          className="pointer-events-none absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video
          ref={ref}
          src={reel.src}
          poster={reel.poster ?? undefined}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-inset ring-[var(--accent)] transition-all duration-300 group-hover:ring-2" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          {reel.category && (
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-soft)]">
              {reel.category}
            </p>
          )}
          <h4 className="truncate text-sm font-semibold tracking-tight">{reel.title}</h4>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur transition-all group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]">
          <Play size={13} fill="currentColor" />
        </span>
      </div>
    </div>
  );
}

function Track({ items, reverse }: { items: Reel[]; reverse?: boolean }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];
  return (
    <div className="marquee-pause relative overflow-hidden">
      <div className={`flex w-max gap-4 ${reverse ? "animate-marquee-reverse" : "marquee-track"}`}>
        {loop.map((r, i) => (
          <VideoCard key={`${r.id}-${i}`} reel={r} />
        ))}
      </div>
      {/* fades laterais */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent sm:w-32" />
    </div>
  );
}

export function ReelMarquee() {
  const { tr } = useLang();
  const { data, isLoading } = useReels();

  const vertical = (data ?? []).filter((r) => r.orientation === "vertical") as Reel[];
  const horizontal = (data ?? []).filter((r) => r.orientation === "horizontal") as Reel[];

  return (
    <section id="reels" className="scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="h-px w-8 bg-[var(--accent)]" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-soft)]">
            {tr("reels.eyebrow")}
          </span>
        </div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{tr("reels.title")}</h2>
          <p className="max-w-sm text-[var(--muted)]">{tr("reels.sub")}</p>
        </div>
      </div>

      {isLoading ? (
        <div className="mx-auto flex max-w-7xl gap-4 px-5 sm:px-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[300px] w-[230px] shrink-0 animate-pulse rounded-2xl bg-[var(--surface-2)]" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Track items={vertical} />
          <Track items={horizontal} reverse />
        </div>
      )}
    </section>
  );
}
