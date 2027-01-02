import { useRef } from 'react';
import { Stats } from './Stats';

const timeline = [
  { organisation: 'Faros', role: 'Full Stack Developer', period: 'Nov 2026 — Present', type: 'Work', current: true },
  { organisation: 'Red Bull Gaming Hub', role: 'Volunteer', period: 'Feb 2025 — Present', type: 'Volunteering', current: true, description: 'Co-developing an internal app for volunteers with React and Java.' },
  { organisation: 'Advantive Belgium', role: 'Junior Microsoft 365 Consultant', period: 'Aug 2026 — Oct 2026', type: 'Work' },
  { organisation: 'Hogeschool PXL', role: 'Bachelor Applied Computer Science', period: '2022 — 2026', type: 'Education', description: 'Application development, graduated with distinction.' },
  { organisation: 'Agnetencollege', role: 'Economics & Mathematics', period: '2016 — 2022', type: 'Education' },
];

export function About() {
  const track = useRef<HTMLOListElement>(null);
  const slide = (direction: number) => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current?.scrollBy({ left: direction * 360, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section id="about" aria-labelledby="about-title" className="px-5 sm:px-8">
      <div className="site-content flex flex-wrap gap-4 py-14">
        <div className="flex-[1_1_320px] overflow-hidden rounded-3xl border border-[#1c2740]">
          <img src="/image/dries.jpeg" alt="Dries Bielen" width="886" height="886" className="h-full w-full object-cover aspect-[4/5]" />
        </div>
        <div className="flex min-w-0 flex-[2_1_520px] flex-wrap content-stretch gap-4">
          <div className="bento flex-[1_1_100%]">
            <p className="eyebrow">About me</p>
            <h2 id="about-title" className="font-display my-3.5 text-[clamp(20px,2.4vw,32px)]">The person behind <span className="accent-text whitespace-nowrap">the code.</span></h2>
            <p className="text-slate-400">I'm Dries, a fullstack developer based in Belgium. I enjoy turning complex problems into practical, user-friendly software. Outside of work you'll find me gaming, occasionally <a href="https://twitch.tv/driesjuhhhh" target="_blank" rel="noopener noreferrer" className="text-slate-200 underline underline-offset-4 hover:text-cyan-300">streaming</a>, or behind a camera.</p>
          </div>
          <div className="bento flex-[1_1_240px]">
            <p className="eyebrow">Currently</p>
            <p className="font-display mt-3 text-3xl">Faros</p>
            <p className="text-cyan-400">Full Stack Developer</p>
          </div>
          <div className="bento flex-[1_1_240px]">
            <p className="eyebrow">Photography</p>
            <p className="mt-3 text-slate-400">Behind the camera when I'm not coding.</p>
            <a href="https://pictures.driesbielen.be/" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block py-2 text-[15px] font-semibold text-cyan-400 hover:text-cyan-200">pictures.driesbielen.be ↗</a>
          </div>
          <Stats />
        </div>
      </div>

      <div className="site-content pt-10 pb-6">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title font-display">My <span className="accent-text">journey.</span></h2>
          <div className="flex items-center gap-2.5">
            <a href="https://www.linkedin.com/in/driesbielen/" target="_blank" rel="noopener noreferrer" className="mr-3 text-cyan-400 hover:text-cyan-200">LinkedIn ↗</a>
            <button type="button" aria-label="Newer" onClick={() => slide(-1)} className="round-button">←</button>
            <button type="button" aria-label="Older" onClick={() => slide(1)} className="round-button">→</button>
          </div>
        </div>
        <ol ref={track} tabIndex={0} aria-label="Timeline" className="timeline pb-3">
          {timeline.map(item => (
            <li key={item.organisation} className="relative flex-[0_0_min(360px,85%)] snap-start pt-[34px] pr-8">
              <span aria-hidden className="absolute inset-x-0 top-[7px] h-0.5 bg-[#263148]" />
              <span aria-hidden className={`absolute top-0 left-0 h-4 w-4 rounded-full border-[3px] bg-[#05070f] ${item.current ? 'border-cyan-400' : 'border-slate-600'}`} />
              <div className="eyebrow !normal-case flex flex-wrap items-center gap-3">{item.period}<span className="rounded-full border border-[#263148] px-2.5">{item.type}</span></div>
              <h3 className="mt-2.5 text-2xl font-bold leading-tight text-slate-50">{item.organisation}</h3>
              <p className="text-cyan-400">{item.role}</p>
              {item.description && <p className="mt-2 text-sm text-slate-400">{item.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
