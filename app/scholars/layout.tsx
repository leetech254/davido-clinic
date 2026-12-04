import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Davido Clinic Executive Leaders',
  description: 'Meet the public executive leadership team of the Davido Linguistic Clinic. Ordinary member records remain private.',
  alternates: { canonical: '/scholars' },
  openGraph: {
    type: 'website',
    title: 'Davido Clinic Executive Leaders | Davido Clinic',
    description: 'The public executive leadership page for the Davido Linguistic Clinic.',
    url: '/scholars',
  },
};

export default function ScholarsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
