import { useEffect, useState } from "react";
import {
  Lock,
  Plus,
  Trash2,
  Upload,
  Link as LinkIcon,
  ArrowUp,
  ArrowDown,
  Save,
  LogOut,
  Loader2,
  ExternalLink,
} from "lucide-react";
import {
  useReels,
  useCreateReel,
  useUpdateReel,
  useRemoveReel,
  useReorderReels,
  useLogin,
  uploadVideo,
} from "../queries/reels";

const KEY = "majjor_admin_pw";

type Draft = {
  title: string;
  category: string;
  orientation: "vertical" | "horizontal";
  kind: "file" | "embed";
  src: string;
  storageKey?: string | null;
};

const emptyDraft: Draft = {
  title: "",
  category: "",
  orientation: "vertical",
  kind: "file",
  src: "",
};

/* --------------- LOGIN --------------- */
function Login({ onOk }: { onOk: (pw: string) => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const login = useLogin();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    login.mutate(
      { password: pw },
      {
        onSuccess: () => onOk(pw),
        onError: () => setError("Senha incorreta"),
      },
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-[var(--surface)] p-8">
        <div className="mb-6 flex items-center gap-2">
          <span className="text-lg font-bold tracking-[-0.04em]">MAJJOR</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Painel de vídeos</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Entre com sua senha para gerenciar os vídeos do site.</p>

        <div className="mt-6">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3">
            <Lock size={16} className="shrink-0 text-[var(--muted)]" />
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Senha"
              autoFocus
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--muted)]"
            />
          </div>
          {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={login.isPending || !pw}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
        >
          {login.isPending && <Loader2 size={15} className="animate-spin" />}
          Entrar
        </button>
      </form>
    </div>
  );
}

/* --------------- FORM DE VÍDEO --------------- */
function ReelForm({ password, onDone }: { password: string; onDone: () => void }) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [mode, setMode] = useState<"upload" | "link">("upload");
  const [uploading, setUploading] = useState(false);
  const [uploadName, setUploadName] = useState("");
  const [error, setError] = useState("");
  const create = useCreateReel();

  const handleFile = async (file: File) => {
    setError("");
    setUploading(true);
    setUploadName(file.name);
    try {
      const { key, publicPath } = await uploadVideo(password, file);
      setDraft((d) => ({ ...d, src: publicPath, storageKey: key, kind: "file", title: d.title || file.name.replace(/\.[^.]+$/, "") }));
    } catch {
      setError("Falha no upload. Tente um arquivo menor ou outro formato.");
      setUploadName("");
    } finally {
      setUploading(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.src) {
      setError("Envie um arquivo ou cole um link primeiro.");
      return;
    }
    create.mutate(
      { password, data: { ...draft, position: 999 } },
      {
        onSuccess: () => {
          setDraft(emptyDraft);
          setUploadName("");
          onDone();
        },
      },
    );
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-[var(--surface)] p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <Plus size={18} className="text-[var(--accent-soft)]" />
        Adicionar vídeo
      </h2>

      {/* modo */}
      <div className="mt-5 flex gap-2">
        {([
          ["upload", "Enviar arquivo", Upload],
          ["link", "Colar link", LinkIcon],
        ] as const).map(([m, label, Icon]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setDraft((d) => ({ ...d, src: "", storageKey: null, kind: m === "link" ? "embed" : "file" }));
              setUploadName("");
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
              mode === m ? "border-[var(--accent)] bg-[var(--accent)]/10 text-foreground" : "border-border text-[var(--muted)] hover:text-foreground"
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {mode === "upload" ? (
        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-8 text-center transition-colors hover:border-[var(--accent)]">
          {uploading ? (
            <>
              <Loader2 size={20} className="animate-spin text-[var(--accent-soft)]" />
              <span className="text-sm text-[var(--muted)]">Enviando {uploadName}…</span>
            </>
          ) : draft.src && draft.storageKey ? (
            <>
              <span className="text-sm font-medium text-[var(--accent-soft)]">✓ {uploadName}</span>
              <span className="text-xs text-[var(--muted)]">Clique para trocar o arquivo</span>
            </>
          ) : (
            <>
              <Upload size={20} className="text-[var(--muted)]" />
              <span className="text-sm font-medium">Clique para escolher um vídeo</span>
              <span className="text-xs text-[var(--muted)]">MP4, MOV ou WebM</span>
            </>
          )}
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </label>
      ) : (
        <div className="mt-4">
          <input
            value={draft.src}
            onChange={(e) => setDraft({ ...draft, src: e.target.value, kind: "embed", storageKey: null })}
            placeholder="https://youtube.com/... , vimeo.com/... ou link do Drive"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />
          <p className="mt-2 text-xs text-[var(--muted)]">
            Aceita YouTube, Shorts, Vimeo e Google Drive. Link direto de .mp4 também funciona.
          </p>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="Título (ex: Cotes — Clipe)"
          className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
        />
        <input
          value={draft.category}
          onChange={(e) => setDraft({ ...draft, category: e.target.value })}
          placeholder="Categoria (ex: Motion Design)"
          className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
        />
      </div>

      <div className="mt-3 flex gap-2">
        {([
          ["vertical", "Vertical 9:16"],
          ["horizontal", "Horizontal 16:9"],
        ] as const).map(([o, label]) => (
          <button
            key={o}
            type="button"
            onClick={() => setDraft({ ...draft, orientation: o })}
            className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
              draft.orientation === o ? "border-[var(--accent)] bg-[var(--accent)]/10" : "border-border text-[var(--muted)] hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={create.isPending || uploading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
      >
        {create.isPending ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
        Adicionar ao site
      </button>
    </form>
  );
}

/* --------------- LINHA DA LISTA --------------- */
function Row({
  reel,
  password,
  index,
  total,
  onMove,
}: {
  reel: { id: number; title: string; category: string; orientation: string; kind: string; src: string };
  password: string;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
}) {
  const [title, setTitle] = useState(reel.title);
  const [category, setCategory] = useState(reel.category);
  const [orientation, setOrientation] = useState(reel.orientation);
  const update = useUpdateReel();
  const remove = useRemoveReel();
  const dirty = title !== reel.title || category !== reel.category || orientation !== reel.orientation;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl bg-background ${
          orientation === "vertical" ? "h-28 w-16" : "h-20 w-36"
        }`}
      >
        {reel.kind === "file" ? (
          <video src={reel.src} className="h-full w-full object-cover" muted loop playsInline autoPlay preload="metadata" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[var(--muted)]">
            <ExternalLink size={18} />
          </div>
        )}
      </div>

      <div className="grid flex-1 gap-2 sm:grid-cols-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Categoria"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
        <select
          value={orientation}
          onChange={(e) => setOrientation(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        >
          <option value="vertical">Vertical 9:16</option>
          <option value="horizontal">Horizontal 16:9</option>
        </select>
        <p className="truncate self-center text-xs text-[var(--muted)]" title={reel.src}>
          {reel.src}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          onClick={() => onMove(-1)}
          disabled={index === 0}
          className="rounded-lg border border-border p-2 text-[var(--muted)] transition-colors hover:text-foreground disabled:opacity-30"
          title="Subir"
        >
          <ArrowUp size={15} />
        </button>
        <button
          onClick={() => onMove(1)}
          disabled={index === total - 1}
          className="rounded-lg border border-border p-2 text-[var(--muted)] transition-colors hover:text-foreground disabled:opacity-30"
          title="Descer"
        >
          <ArrowDown size={15} />
        </button>
        <button
          onClick={() => update.mutate({ password, id: reel.id, data: { title, category, orientation: orientation as "vertical" | "horizontal" } })}
          disabled={!dirty || update.isPending}
          className="rounded-lg bg-[var(--accent)] p-2 text-white transition-opacity disabled:opacity-30"
          title="Salvar"
        >
          {update.isPending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
        </button>
        <button
          onClick={() => {
            if (confirm(`Remover "${reel.title || reel.src}"?`)) remove.mutate({ password, id: reel.id });
          }}
          disabled={remove.isPending}
          className="rounded-lg border border-border p-2 text-red-400 transition-colors hover:border-red-400 disabled:opacity-30"
          title="Remover"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

/* --------------- PÁGINA --------------- */
export default function AdminPage() {
  const [password, setPassword] = useState<string | null>(null);
  const { data, isLoading } = useReels();
  const reorder = useReorderReels();

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) setPassword(saved);
  }, []);

  if (!password) {
    return (
      <Login
        onOk={(pw) => {
          localStorage.setItem(KEY, pw);
          setPassword(pw);
        }}
      />
    );
  }

  const list = data ?? [];

  const move = (index: number, dir: -1 | 1) => {
    const next = [...list];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    reorder.mutate({ password, items: next.map((r, i) => ({ id: r.id, position: i })) });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-[-0.04em]">MAJJOR</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span className="ml-2 text-sm text-[var(--muted)]">Painel de vídeos</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent)]"
            >
              Ver site
            </a>
            <button
              onClick={() => {
                localStorage.removeItem(KEY);
                setPassword(null);
              }}
              className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-foreground"
            >
              <LogOut size={13} />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <ReelForm password={password} onDone={() => {}} />

        <div className="mt-10">
          <h2 className="mb-1 text-lg font-semibold tracking-tight">
            Vídeos no site <span className="text-[var(--muted)]">({list.length})</span>
          </h2>
          <p className="mb-5 text-sm text-[var(--muted)]">
            A ordem aqui é a ordem que aparece nas esteiras do site.
          </p>

          {isLoading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-28 animate-pulse rounded-2xl bg-[var(--surface-2)]" />
              ))}
            </div>
          ) : list.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-[var(--muted)]">
              Nenhum vídeo ainda. Adicione o primeiro acima.
            </div>
          ) : (
            <div className="space-y-3">
              {list.map((r, i) => (
                <Row key={r.id} reel={r} password={password} index={i} total={list.length} onMove={(d) => move(i, d)} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
