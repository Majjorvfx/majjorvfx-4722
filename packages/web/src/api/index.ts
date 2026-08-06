import type { RouterClient } from "@orpc/server";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createApp } from "./__core/app";
import { ping } from "./routes/ping";
import { reels } from "./routes/reels";
import { s3, S3_BUCKET } from "./lib/s3";

// API features are oRPC procedures, one file per feature in ./routes/,
// composed into this router — typed end-to-end via the clients
// (web: src/web/lib/api.ts, mobile: lib/api.ts).
// Patterns and examples: skills/app/references/api.md
export const router = {
  ping,
  reels,
};

export type AppRouter = typeof router;
/** Typed client for the router — used by the web and mobile api clients. */
export type AppRouterClient = RouterClient<AppRouter>;

const app = createApp(router);

/**
 * Serve vídeos enviados pelo painel: redireciona para uma URL presignada.
 * O <video> do navegador segue o redirect normalmente (inclusive range requests).
 */
app.get("/api/media/:key{.+}", async (c) => {
  const key = decodeURIComponent(c.req.param("key"));
  try {
    const url = await getSignedUrl(s3, new GetObjectCommand({ Bucket: S3_BUCKET, Key: key }), {
      expiresIn: 3600,
    });
    return c.redirect(url, 302);
  } catch {
    return c.json({ error: "Not found" }, 404);
  }
});

export default app;
