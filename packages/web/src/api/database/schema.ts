import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Vídeos do carrossel do portfólio (esteira rolante).
 * orientation: "vertical" (9:16) | "horizontal" (16:9)
 * kind: "file" (mp4 direto / upload) | "embed" (YouTube, Vimeo, Drive)
 */
export const reels = sqliteTable("reels", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull().default(""),
  category: text("category").notNull().default(""),
  orientation: text("orientation").notNull().default("vertical"),
  kind: text("kind").notNull().default("file"),
  /** URL do vídeo (link externo, /api/media/<key> para upload, ou /videos/x.mp4) */
  src: text("src").notNull(),
  /** Chave no storage quando o vídeo foi enviado por upload */
  storageKey: text("storage_key"),
  /** Imagem de capa opcional exibida antes do play */
  poster: text("poster"),
  position: integer("position").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type Reel = typeof reels.$inferSelect;
