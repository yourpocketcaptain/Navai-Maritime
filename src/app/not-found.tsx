import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white p-8 text-slate-950">
      <h1 className="text-3xl font-semibold">No encontramos esa página</h1>
      <Link className="mt-4 inline-block underline" href="/">
        Volver a NavAI Tech
      </Link>
    </main>
  );
}
