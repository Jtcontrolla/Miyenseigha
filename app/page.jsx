import { IntroProvider } from '@/components/home/Intro';
import Hero from '@/components/home/Hero';
import PersonalIntro from '@/components/home/PersonalIntro';
import WhatIDo from '@/components/home/WhatIDo';
import SelectedWork from '@/components/home/SelectedWork';
import Skills from '@/components/home/Skills';
import Tools from '@/components/home/Tools';
import FounderPreview from '@/components/home/FounderPreview';
import ContentCreation from '@/components/home/ContentCreation';
import FinalCta from '@/components/home/FinalCta';

export default function HomePage() {
  return (
    <IntroProvider>
      <Hero />
      <PersonalIntro />
      <WhatIDo />
      <SelectedWork />
      <Skills />
      <Tools />
      <FounderPreview />
      <ContentCreation />
      <FinalCta />
    </IntroProvider>
  );
}
