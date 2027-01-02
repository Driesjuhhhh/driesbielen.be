const stats = [
  { number: '14', label: 'Projects' },
  { number: '1000+', label: 'Commits this year', accent: true },
  { number: '8', label: 'Happy clients' },
  { number: '∞', label: 'Cans of Red Bull' },
];

export function Stats() {
  return (
    <dl aria-label="At a glance" className="flex flex-[1_1_100%] flex-wrap gap-4">
      {stats.map(({ number, label, accent }) => (
        <div key={label} className="bento flex flex-[1_1_130px] flex-col-reverse justify-end">
          <dt className="eyebrow">{label}</dt>
          {/* DRS Display has no proper infinity sign */}
          <dd className={`${number === '∞' ? 'font-extrabold' : 'font-display'} text-[38px] leading-tight ${accent ? 'text-cyan-400' : 'text-slate-50'}`}>{number}</dd>
        </div>
      ))}
    </dl>
  );
}
