import { z } from "zod";
import { asc, eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { s3, S3_BUCKET } from "../lib/s3";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "majjor2026";

function assertAdmin(password: string) {
  if (password !== ADMIN_PASSWORD) {
    throw new ORPCError("UNAUTHORIZED", { message: "Senha incorreta" });
  }
}

const reelInput = z.object({
  title: z.string().default(""),
  category: z.string().default(""),
  orientation: z.enum(["vertical", "horizontal"]).default("vertical"),
  kind: z.enum(["file", "embed"]).default("file"),
  src: z.string().min(1),
  storageKey: z.string().nullish(),
  poster: z.string().nullish(),
  position: z.number().default(0),
});

export const reels = {
  /** Lista pública, ordenada pela posição */
  list: base.handler(() => db.select().from(schema.reels).orderBy(asc(schema.reels.position), asc(schema.reels.id))),

  login: base.input(z.object({ password: z.string() })).handler(({ input }) => {
    assertAdmin(input.password);
    return { ok: true };
  }),

  create: base
    .input(z.object({ password: z.string(), data: reelInput }))
    .handler(async ({ input }) => {
      assertAdmin(input.password);
      const [row] = await db.insert(schema.reels).values(input.data).returning();
      return row;
    }),

  update: base
    .input(z.object({ password: z.string(), id: z.number(), data: reelInput.partial() }))
    .handler(async ({ input }) => {
      assertAdmin(input.password);
      const [row] = await db
        .update(schema.reels)
        .set(input.data)
        .where(eq(schema.reels.id, input.id))
        .returning();
      if (!row) throw new ORPCError("NOT_FOUND", { message: "Vídeo não encontrado" });
      return row;
    }),

  remove: base
    .input(z.object({ password: z.string(), id: z.number() }))
    .handler(async ({ input }) => {
      assertAdmin(input.password);
      await db.delete(schema.reels).where(eq(schema.reels.id, input.id));
      return { ok: true };
    }),

  /** Reordena em lote: [{ id, position }] */
  reorder: base
    .input(z.object({ password: z.string(), items: z.array(z.object({ id: z.number(), position: z.number() })) }))
    .handler(async ({ input }) => {
      assertAdmin(input.password);
      for (const it of input.items) {
        await db.update(schema.reels).set({ position: it.position }).where(eq(schema.reels.id, it.id));
      }
      return { ok: true };
    }),

  /** URL presignada para enviar o arquivo direto do navegador para o storage */
  presign: base
    .input(z.object({ password: z.string(), filename: z.string(), contentType: z.string() }))
    .handler(async ({ input }) => {
      assertAdmin(input.password);
      const safe = input.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const key = `reels/${Date.now()}-${safe}`;
      const url = await getSignedUrl(
        s3,
        new PutObjectCommand({ Bucket: S3_BUCKET, Key: key, ContentType: input.contentType }),
        { expiresIn: 900 },
      );
      return { url, key, publicPath: `/api/media/${encodeURIComponent(key)}` };
    }),
};
