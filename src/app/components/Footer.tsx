import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FileText } from 'lucide-react';
import { getCvUrl } from '@/app/lib/cv';

const links = [
  { href: 'https://github.com/driesjuhhhh', label: 'GitHub', icon: <FontAwesomeIcon icon={faGithub} /> },
  { href: 'https://www.linkedin.com/in/driesbielen/', label: 'LinkedIn', icon: <FontAwesomeIcon icon={faLinkedin} /> },
  { href: getCvUrl(), label: 'CV', icon: <FileText size={15} aria-hidden /> },
];

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-[#1a2335] bg-[radial-gradient(circle_at_20%_100%,rgb(34_211_238/0.22),transparent_55%)] px-5 sm:px-8 pt-22 pb-10 text-slate-50">
      <div data-aos="fade-up" className="site-content">
        <h2 id="contact-title" className="font-display mb-5 text-[clamp(22px,4vw,54px)]">Let's build something <span className="accent-text">great.</span></h2>
        <p className="mb-8">Feel free to reach out for collaborations or just a friendly chat.</p>
        <address className="not-italic">
          <a href="mailto:hello@driesbielen.be" className="inline-block rounded-xl bg-cyan-400 px-6 sm:px-9 py-4 font-semibold text-[#05070f] hover:bg-cyan-200">hello@driesbielen.be</a>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            {links.map(({ href, label, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 text-slate-300 hover:text-cyan-200">{icon}{label}</a>
            ))}
          </div>
        </address>
        <p className="eyebrow mt-16">© {new Date().getFullYear()} Dries Bielen — Built with curiosity.</p>
      </div>
    </footer>
  );
}
