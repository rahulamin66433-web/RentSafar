"use server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured, sb, supabaseUrl } from "@/lib/supabase";
import { STYLES } from "@/lib/types";

const COOKIE = "rs_admin";
const str = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);

/** Returns the signed-in admin's token. Database policies enforce the same rule again. */
export async function requireAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!isSupabaseConfigured || !token) redirect("/admin/login");
  const ok = await sb("/rest/v1/rpc/is_admin", { method: "POST", token, body: "{}" }).catch(() => false);
  if (ok !== true) redirect("/admin/login");
  return token;
}

export async function login(form: FormData) {
  let token = "";
  let maxAge = 3600;
  try {
    const res = await sb("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({ email: str(form, "email"), password: String(form.get("password") ?? "") }),
    });
    const ok = await sb("/rest/v1/rpc/is_admin", { method: "POST", token: res.access_token, body: "{}" });
    if (ok === true) { token = res.access_token; maxAge = res.expires_in ?? 3600; }
  } catch {
    // Same message for every failure, so accounts cannot be probed.
  }
  if (!token) redirect("/admin/login?error=1");
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login");
}

async function uploadImage(file: FormDataEntryValue | null, slug: string, token: string) {
  if (!(file instanceof File) || !file.size) return null;
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" }[file.type];
  if (!ext || file.size > 3 * 1024 * 1024) redirect("/admin?error=image");
  const name = `${slug}-${Date.now()}.${ext}`;
  await sb(`/storage/v1/object/vehicle-images/${name}`, {
    method: "POST", token, headers: { "Content-Type": file.type }, body: await file.arrayBuffer(),
  });
  return `${supabaseUrl}/storage/v1/object/public/vehicle-images/${name}`;
}

export async function saveVehicle(form: FormData) {
  const token = await requireAdmin();
  const isNew = form.get("isNew") === "1";
  const name = str(form, "name", 60);
  const slug = isNew ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : str(form, "slug", 80);
  const price = Number(form.get("price"));
  const style = str(form, "style");
  const type = str(form, "type");
  if (!name || !/^[a-z0-9-]+$/.test(slug) || !Number.isInteger(price) || price <= 0 || !(style in STYLES) || !["car", "bike"].includes(type))
    redirect("/admin?error=fields");

  const image = await uploadImage(form.get("image"), slug, token);
  const row = {
    name, price, style, type,
    description: str(form, "description", 600),
    featured: form.get("featured") === "on",
    available: form.get("available") === "on",
    ...(image ? { image_url: image } : {}),
  };
  try {
    await sb(isNew ? "/rest/v1/vehicles" : `/rest/v1/vehicles?slug=eq.${slug}`, {
      method: isNew ? "POST" : "PATCH", token,
      body: JSON.stringify(isNew ? { ...row, slug } : row),
    });
  } catch (e) {
    console.error(e);
    redirect("/admin?error=save");
  }
  revalidatePath("/", "layout");
  redirect("/admin?saved=1");
}

export async function setEnquiryStatus(form: FormData) {
  const token = await requireAdmin();
  const id = Number(form.get("id"));
  const status = str(form, "status");
  if (!Number.isInteger(id) || !["new", "contacted", "confirmed", "closed"].includes(status)) redirect("/admin?error=fields");
  await sb(`/rest/v1/enquiries?id=eq.${id}`, { method: "PATCH", token, body: JSON.stringify({ status }) });
  redirect("/admin?saved=1");
}

export async function deleteEnquiry(form: FormData) {
  const token = await requireAdmin();
  const id = Number(form.get("id"));
  if (Number.isInteger(id)) await sb(`/rest/v1/enquiries?id=eq.${id}`, { method: "DELETE", token });
  redirect("/admin?saved=1");
}

export async function saveSettings(form: FormData) {
  const token = await requireAdmin();
  const data = {
    phone: str(form, "phone", 20),
    whatsapp: str(form, "whatsapp", 20).replace(/\D/g, ""),
    address: str(form, "address"),
    hours: str(form, "hours"),
    email: str(form, "email", 120),
    googleProfileUrl: str(form, "googleProfileUrl"),
    mapQuery: str(form, "mapQuery"),
  };
  if (!data.phone || data.whatsapp.length < 10 || !data.address || (data.googleProfileUrl && !data.googleProfileUrl.startsWith("https://")))
    redirect("/admin?error=fields");
  await sb("/rest/v1/settings?id=eq.1", { method: "PATCH", token, body: JSON.stringify({ data }) });
  revalidatePath("/", "layout");
  redirect("/admin?saved=1");
}
