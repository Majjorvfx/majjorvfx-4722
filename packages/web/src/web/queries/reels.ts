import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { orpc, client } from "../lib/api";

export function useReels() {
  return useQuery(orpc.reels.list.queryOptions({ staleTime: 30_000 }));
}

function useInvalidate() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: orpc.reels.key() });
}

export function useLogin() {
  return useMutation(orpc.reels.login.mutationOptions());
}

export function useCreateReel() {
  const invalidate = useInvalidate();
  return useMutation(orpc.reels.create.mutationOptions({ onSuccess: invalidate }));
}

export function useUpdateReel() {
  const invalidate = useInvalidate();
  return useMutation(orpc.reels.update.mutationOptions({ onSuccess: invalidate }));
}

export function useRemoveReel() {
  const invalidate = useInvalidate();
  return useMutation(orpc.reels.remove.mutationOptions({ onSuccess: invalidate }));
}

export function useReorderReels() {
  const invalidate = useInvalidate();
  return useMutation(orpc.reels.reorder.mutationOptions({ onSuccess: invalidate }));
}

/** Envia o arquivo direto para o storage e devolve o caminho público */
export async function uploadVideo(password: string, file: File) {
  const { url, key, publicPath } = await client.reels.presign({
    password,
    filename: file.name,
    contentType: file.type || "video/mp4",
  });
  const res = await fetch(url, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type || "video/mp4" },
  });
  if (!res.ok) throw new Error("Falha no upload");
  return { key, publicPath };
}
