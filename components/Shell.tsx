import Link from 'next/link';
import { logoPath } from '@/lib/preview';
import { LulsAiChat } from '@/components/LulsAiChat';

const whatsapp = 'https://wa.me/254712729894';

export function Shell({ children }: { children: React.ReactNode }) {
  return <div className="site-shell">
    <div className="topline"><span>DAVIDO LINGUISTIC CLINIC</span><span>READ · WRITE · SPEAK · CONNECT</span></div>
    <div className="deadline-banner" role="status" aria-label="Clinic message"><div className="deadline-track"><span>Every learner can learn · Patient, inclusive literacy support across Kenya ↗</span><span aria-hidden="true">Every learner can learn · Patient, inclusive literacy support across Kenya ↗</span></div></div>
    <header className="nav-wrap">
      <Link className="brand" href="/"><img src={logoPath} alt="Davido Linguistic Clinic mark" /><span><b>Davido Clinic</b><small>Language & Literacy Centre</small></span></Link>
      <nav><Link href="/services">Services</Link><Link href="/programme">Learn to read</Link><Link href="/about">About us</Link><Link href="/research">Updates</Link><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Talk to the clinic <span>↗</span></a></nav>
    </header>
    <main>{children}</main><LulsAiChat />
    <footer className="footer"><div><div className="footer-mark">Davido Clinic</div><p>Patient language, literacy, communication, and academic support for learners, families, schools, and communities across Kenya.</p></div><div className="footer-links"><Link href="/services">Our services</Link><Link href="/programme">Learn to read and write</Link><Link href="/about">Founder and values</Link><Link href="/research">News and resources</Link><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp enquiry ↗</a></div><div className="support-links"><strong>Talk to the clinic</strong><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp +254 712 729 894 ↗</a><a href="mailto:jamesdavidson283@gmail.com">jamesdavidson283@gmail.com</a><a href="tel:+254712729894">Call +254 712 729 894</a></div><small>© 2026 Davido Linguistic Clinic · Read. Write. Speak. Connect.</small></footer>
  </div>;
}
