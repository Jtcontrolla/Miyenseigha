import { Suspense } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import HireExperience from '@/components/hire/HireExperience';

export const metadata = {
  title: 'Hire Me',
  description: 'Work with Timothy Miyenseigha on design, software, content or training.',
};

export default function HirePage() {
  return (
    <>
      <PageHeader
        title="Let’s build"
        lead="Products, software, content or training — pick what you need and tell me where you’re headed."
        glow="rgba(59,108,255,0.2)"
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <HireExperience />
      </Suspense>
    </>
  );
}
