import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { featuredProjects, additionalProjects } from '@/app/data/projects';
import { SectionHeading } from './SectionHeading';
import { ProjectDetail } from './ProjectDetail';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import type { Project } from '@/app/data/projects';

// logos look better than the stock photos in project.image
const logos: Record<string, { src: string; invert?: boolean }> = {
  'rbgh-red-bull-gaming-hub': { src: '/image/RBGH.png' },
};

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollWidth > el.clientWidth + el.scrollLeft + 1);
    };
    update();
    el.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <section className="px-5 sm:px-8 py-16 md:py-24" id="projects" aria-labelledby="projects-title">
        <div data-aos="fade-up" className="site-content">
          <SectionHeading id="projects-title" label="Projects">
            Selected <span className="accent-text">work.</span>
          </SectionHeading>

          <div className="grid gap-6 mb-16 md:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const logo = logos[project.slug];
              return (
                <button key={project.slug} type="button" onClick={() => setOpen(project)} className="project-card group text-left">
                  <div className="project-card-media">
                    {logo
                      ? <img src={logo.src} alt="" loading="lazy" className={`project-card-logo ${logo.invert ? 'invert' : ''}`} />
                      : <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    <span className="project-card-chip"><span className="text-cyan-400">0{index + 1}</span>{project.duration}</span>
                  </div>
                  <div className="px-7 pt-6 pb-7">
                    <h3 className="flex items-center justify-between gap-4 text-[22px] font-bold text-slate-50">
                      {project.title}
                      <ArrowUpRight aria-hidden size={22} className="shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300 motion-reduce:transform-none" />
                    </h3>
                    <p className="mt-2 text-[15px] text-slate-400">{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map(tag => <li key={tag} className="tag">{tag}</li>)}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Additional Projects - Horizontal Scroll */}
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-[clamp(20px,2.4vw,32px)] text-slate-50">More <span className="accent-text">projects.</span></h3>
            <span className="eyebrow">← Scroll horizontally →</span>
          </div>

          <div className="relative mb-4">
            <div ref={scrollRef} className="carousel-scroll overflow-x-auto pt-2 pb-4 -mx-4 px-4">
              <div className="flex gap-4" style={{ width: 'max-content' }}>
              {additionalProjects.map((project, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setOpen(project)}
                  className="flex-shrink-0 text-left"
                  style={{ width: '300px' }}
                >
                  <div className="project-card group h-full">
                    <div className="p-6">
                      <h3 className="text-[19px] font-bold mb-2 text-slate-50 transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
              </div>
            </div>

            {/* Left / Right Scroll Buttons */}
            {canScrollLeft && (
              <button
                aria-label="Scroll left"
                onClick={(e) => {
                  e.stopPropagation();
                  const el = scrollRef.current;
                  if (!el) return;
                  el.scrollBy({ left: -Math.round(el.clientWidth * 0.8), behavior: 'smooth' });
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 border border-white/15 bg-slate-950/80 backdrop-blur text-white p-2 rounded-full shadow-lg hover:border-cyan-300/50 hover:text-cyan-300 hidden md:inline-flex"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {canScrollRight && (
              <button
                aria-label="Scroll right"
                onClick={(e) => {
                  e.stopPropagation();
                  const el = scrollRef.current;
                  if (!el) return;
                  el.scrollBy({ left: Math.round(el.clientWidth * 0.8), behavior: 'smooth' });
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 border border-white/15 bg-slate-950/80 backdrop-blur text-white p-2 rounded-full shadow-lg hover:border-cyan-300/50 hover:text-cyan-300 hidden md:inline-flex"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
          
        </div>
      </section>

      <Dialog open={!!open} onOpenChange={o => !o && setOpen(null)}>
        <DialogContent className="[&>button:last-child]:hidden h-dvh max-h-none w-full max-w-none rounded-none border-0 overflow-y-auto bg-[#05070f] p-6 text-white sm:h-auto sm:max-h-[90vh] sm:w-[calc(100%-2rem)] sm:max-w-3xl sm:rounded-3xl sm:border sm:border-[#1c2740] sm:p-10">
          {/* Sticky so the X stays visible while scrolling; replaces the default (scrolling) X */}
          <DialogClose aria-label="Close" className="sticky top-0 z-10 -mb-12 justify-self-end flex h-10 w-10 items-center justify-center rounded-lg border border-[#263148] bg-[#0b101c] text-slate-50 hover:border-cyan-300"><X className="h-4 w-4" /></DialogClose>
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          <DialogDescription className="sr-only">{open?.description}</DialogDescription>
          {open && <ProjectDetail project={open} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
