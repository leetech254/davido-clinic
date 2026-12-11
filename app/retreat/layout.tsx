import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Davido Linguistic Clinic',
  description: 'Davido Linguistic Clinic public information and contact page.',
  robots: { index: false, follow: false },
};

export default function RetreatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
