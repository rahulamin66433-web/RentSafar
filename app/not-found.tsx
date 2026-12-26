import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-navy">This road does not go anywhere</h1>
      <p className="mt-3 text-slate-600">The page you were looking for does not exist or has moved.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link className="btn btn-red" href="/">Back to home</Link>
        <Link className="btn btn-outline" href="/vehicles">See vehicles</Link>
      </div>
    </div>
  );
}
