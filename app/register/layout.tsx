import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register or Enrol | Davido Linguistic Clinic',
  description: 'Register a learner or send an enrolment enquiry to Davido Linguistic Clinic for literacy, language, tutoring, and inclusive communication support.',
  robots: { index: false, follow: false },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
