import { Suspense } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import PortfolioExplorer from '@/components/portfolio/PortfolioExplorer';

export const metadata = {
  title: 'Portfolio',
  description: 'Websites and software, product and graphic design, mentorship, content and experiments by Timothy Miyenseigha.',
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        lead="Software, design, teaching, content and experiments — filter by discipline or open any project for the full story."
        glow="rgba(59,108,255,0.22)"
      />
      <Suspense fallback={<div className="shell min-h-[60vh]" />}>
        <PortfolioExplorer />
      </Suspense>
    </>
  );
}
