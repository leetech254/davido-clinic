import Link from 'next/link';
export const metadata = { title: 'Services | Davido Linguistic Clinic', description: 'Literacy, language, tutoring, assessment, holiday and inclusive communication services from Davido Linguistic Clinic.' };
const services = [
  ['English literacy', 'Reading foundations, handwriting, spelling, comprehension, writing and everyday communication for beginners and developing readers.'],
  ['Kiswahili literacy', 'A parallel, practical pathway that supports reading, writing, vocabulary, sentences and confident communication in Kiswahili.'],
  ['Tutoring and holiday programmes', 'Individual and small-group support for learners who need extra practice, structured home activities, or focused holiday learning.'],
  ['French and German', 'Beginner language exposure and communication practice for learners, families and institutions seeking additional languages.'],
  ['Kenyan Sign Language and inclusion', 'Introductory KSL and inclusive communication awareness, with a commitment to accessible participation and learner dignity.'],
  ['Assessment and progress monitoring', 'Starting-point checks, regular review, learner feedback and practical next steps so families can see progress clearly.'],
  ['Learning materials', 'Guided practice sheets, word cards, reading activities and other educational resources for lessons and home practice.'],
  ['Schools and community partnerships', 'Literacy campaigns, school support, facilitator collaboration and community outreach beginning around Laikipia University and surrounding communities.'],
];
export default function Services(){ return <main className="page-wrap"><div className="eyebrow">What we do</div><h1>Language support that meets learners where they are.</h1><p className="lead">Davido Linguistic Clinic works across Kenya, beginning around Laikipia University and surrounding communities, to help learners read, write, speak and connect with confidence.</p><div className="card-grid">{services.map(([title, text])=><article className="info-card" key={title}><div className="eyebrow">Clinic service</div><h2>{title}</h2><p>{text}</p></article>)}</div><section className="feature-panel"><div><div className="eyebrow">Our promise</div><h2>Progress is built through patient practice.</h2><p>We combine learner-centred teaching, safeguarding, welfare, academic quality assurance, records and responsible partnerships. Every learner deserves a respectful place to begin.</p></div><Link className="button gold" href="https://wa.me/254712729894">Ask about support ↗</Link></section></main> }
