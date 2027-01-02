export function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display text-7xl md:text-8xl accent-text">404</h1>
      <p className="font-display mt-6 text-xl text-slate-50">Page not found</p>
      <p className="mt-4 max-w-md text-slate-400">The page you're looking for doesn't exist or has been moved.</p>
      <a href="/" className="mt-8 rounded-full bg-slate-300 px-8 py-4 font-semibold text-[#05070f] hover:bg-white">Back to Home</a>
    </section>
  );
}
