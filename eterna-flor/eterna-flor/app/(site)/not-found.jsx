import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="section text-center">
      <p className="text-5xl" aria-hidden>🥀</p>
      <h1 className="mt-4 text-4xl">No encontramos esa página</h1>
      <p className="mt-2 text-vino/70">Pero tenemos muchas flores esperándote.</p>
      <Link href="/catalogo" className="btn-primary mt-6">Ver catálogo</Link>
    </div>
  );
}
