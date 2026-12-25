import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center gap-6 px-6 text-center">
      <p className="font-mono text-sm tracking-widest text-[var(--violet)]">SB. / 404</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Page not found.</h1>
      <p>This link may be outdated. You can still explore my work.</p>
      <nav aria-label="Portfolio shortcuts" className="flex flex-wrap justify-center gap-6 underline underline-offset-4">
        <Link href="/">Back home</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/recruiter">Recruiter mode</Link>
      </nav>
    </main>
  );
}
