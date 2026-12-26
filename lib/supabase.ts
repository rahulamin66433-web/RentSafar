import "server-only";

export const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "") ?? "";
export const supabaseKey = process.env.SUPABASE_ANON_KEY ?? "";
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

type Options = RequestInit & { token?: string; next?: { revalidate?: number } };

/** Minimal REST client. Row Level Security (supabase/schema.sql) enforces permissions. */
export async function sb(path: string, { token, headers, ...init }: Options = {}) {
  const res = await fetch(`${supabaseUrl}${path}`, {
    ...init,
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${token ?? supabaseKey}`,
      ...(typeof init.body === "string" ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    ...(init.next ? {} : { cache: "no-store" as const }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
