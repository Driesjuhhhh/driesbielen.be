export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="flex min-h-[calc(min(100svh,960px)-96px)] flex-col items-center justify-center px-5 pt-8 pb-16 sm:px-8 text-center">
      <p className="eyebrow">Dries Bielen · Peer, Belgium</p>
      <h1 id="hero-title" className="font-display mt-6 text-[clamp(28px,5vw,64px)] text-slate-300">Fullstack<br />Developer</h1>
      <p className="font-display mt-3.5 text-[clamp(16px,2.2vw,28px)] text-[#5fa8b8]">Great software.</p>
      <p className="mt-7 mb-8 max-w-[560px] text-lg sm:text-[19px] text-slate-400">I turn complex problems into things that just work. From the first interface to the last API endpoint.</p>
      <div className="flex flex-wrap justify-center gap-3.5">
        <a href="#projects" className="rounded-full bg-slate-300 px-8 py-4 font-semibold text-[#05070f] hover:bg-white">Explore my work</a>
        <a href="#contact" className="rounded-full border border-[#2a3650] px-8 py-4 font-semibold text-slate-50 hover:border-cyan-300">Let's talk</a>
      </div>
    </section>
  );
}
