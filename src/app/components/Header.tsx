import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faTwitch } from '@fortawesome/free-brands-svg-icons';
import { faCamera } from '@fortawesome/free-solid-svg-icons';

const socials = [
  { href: 'https://pictures.driesbielen.be/', label: 'Photography', icon: faCamera },
  { href: 'https://twitch.tv/driesjuhhhh', label: 'Twitch', icon: faTwitch },
  { href: 'https://github.com/driesjuhhhh', label: 'GitHub', icon: faGithub },
  { href: 'https://www.linkedin.com/in/driesbielen/', label: 'LinkedIn', icon: faLinkedin },
];

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const updateNavigation = () => {
      const current = sections.find(({ id }) => {
        const bounds = document.getElementById(id)?.getBoundingClientRect();
        return bounds && bounds.top <= window.innerHeight * 0.35 && bounds.bottom > window.innerHeight * 0.35;
      });
      setActive(current?.id ?? '');
    };
    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);
    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-6 text-white">
      <div className="site-content flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-3xl sm:rounded-full border border-[#1c2740] bg-[#0a0f1b]/80 py-2.5 pl-5 sm:pl-7 pr-4 backdrop-blur-xl">
        <a href="#home" aria-label="Dries Bielen — home" className="inline-flex py-2"><img src="/brand/logo-white.png" alt="DRS" width="92" height="22" className="h-[22px] w-[92px]" /></a>
        <nav aria-label="Main navigation" className="order-last flex w-full justify-center gap-6 text-sm md:order-none md:w-auto md:gap-7">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`py-2.5 hover:text-cyan-200 ${active === id ? 'text-cyan-300' : 'text-slate-300'}`}>{label}</a>
          ))}
        </nav>
        <div className="flex gap-1.5 sm:gap-2">
          {socials.map(({ href, label, icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid h-10 w-10 place-items-center rounded-full border border-[#2a3650] text-slate-300 hover:border-cyan-300 hover:text-cyan-200">
              <FontAwesomeIcon icon={icon} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
