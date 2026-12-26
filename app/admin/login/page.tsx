import { isSupabaseConfigured } from "@/lib/supabase";
import { login } from "../actions";

export const metadata = { title: "Admin sign in | Rent Safar", robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="wrap max-w-md py-16">
      <h1 className="mb-6 text-3xl font-extrabold text-navy">Admin sign in</h1>
      {!isSupabaseConfigured ? (
        <p className="card">The dashboard is not set up yet. Add SUPABASE_URL and SUPABASE_ANON_KEY as described in the README.</p>
      ) : (
        <form action={login} className="card space-y-4">
          {error && <p role="alert" className="error">Sign in failed. Check your email and password.</p>}
          <label className="block"><span className="label">Email</span><input className="input" name="email" type="email" autoComplete="username" required /></label>
          <label className="block"><span className="label">Password</span><input className="input" name="password" type="password" autoComplete="current-password" required /></label>
          <button className="btn btn-navy w-full py-3">Sign in</button>
        </form>
      )}
    </div>
  );
}
