import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Davido Linguistic Clinic',
  description: 'Visit the Davido Linguistic Clinic homepage for public information and contact details.',
  robots: { index: false, follow: false },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
