import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research and updates',
  description: 'Public Davido Clinic research notes, language resources, announcements, and community updates.',
  alternates: { canonical: '/research' },
};

export default function ResearchHub() {
  return <div className="section content-hub"><div className="actions" style={{ marginBottom: 28 }}><Link className="button alt" href="/">← Back to homepage</Link><a className="button gold" href="https://wa.me/254712729894" target="_blank" rel="noreferrer">Ask the clinic ↗</a></div><div className="directory-head"><div><div className="eyebrow">Public knowledge desk</div><h1 style={{ font: '600 58px/.98 Fraunces,serif', letterSpacing: '-.05em', margin: '0 0 14px' }}>Research, resources, and updates.</h1><p style={{ color: 'var(--muted)', maxWidth: 600, lineHeight: 1.7 }}>This space will share practical language resources, literacy guidance, and public clinic announcements.</p></div></div><div className="content-cards"><article className="content-card featured"><div className="tag">Learning resource</div><h2>Language learning across disciplines</h2><p>Language skills support learning, confidence, and participation at every age. Contact the clinic for practical guidance on reading, writing, speaking, and communication.</p></article><article className="content-card"><div className="tag">Clinic updates</div><h2>Stay connected</h2><p>For the latest programme information or to ask a question, contact Davido Linguistic Clinic directly by WhatsApp or phone.</p><div className="actions"><a className="button gold" href="https://wa.me/254712729894" target="_blank" rel="noreferrer">WhatsApp the clinic ↗</a><a className="button alt" href="tel:+254712729894">Call +254 712 729 894</a></div></article></div></div>;
}
