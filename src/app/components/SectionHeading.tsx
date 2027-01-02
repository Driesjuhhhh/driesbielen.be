import type { ReactNode } from 'react';

export function SectionHeading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: ReactNode }) {
  return (
    <div className="mb-9">
      <p className="eyebrow !text-cyan-400">{label}</p>
      <h2 id={id} className="section-title font-display mt-3">{children}</h2>
      {intro && <p className="mt-4 max-w-xl text-slate-400">{intro}</p>}
    </div>
  );
}
