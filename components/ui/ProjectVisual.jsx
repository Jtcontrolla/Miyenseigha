import Image from 'next/image';
import Mockup from './Mockup';

// Renders a project's real image, or its CSS mockup when no screenshot exists yet.
// Card shape for a project: portrait on phones when it has a portrait cover, otherwise `fallback`.
export const coverAspect = (project, fallback = 'aspect-[4/3]') =>
  project.imageMobile ? 'aspect-[900/1183] md:aspect-video' : fallback;

export default function ProjectVisual({ project, sizes = '(max-width: 768px) 100vw, 50vw', className = '', contain = false }) {
  return (
    <div className={`relative overflow-hidden bg-graphite ${className}`}>
      {project.image && project.imageMobile ? (
        // Art direction: portrait presentation on phones, landscape from tablet up.
        // Hidden lazy images are not downloaded, so each device fetches only its own cover.
        <>
          <Image src={project.imageMobile.src} alt={project.imageMobile.alt} fill sizes="100vw" className="object-cover md:hidden" />
          <Image src={project.image.src} alt={project.image.alt} fill sizes={sizes} className="hidden object-cover md:block" />
        </>
      ) : project.image && (contain || project.image.h > project.image.w) ? (
        <>
          <Image src={project.image.src} alt="" aria-hidden fill sizes="200px" className="scale-125 object-cover opacity-40 blur-2xl" />
          <Image src={project.image.src} alt={project.image.alt} fill sizes={sizes} className="object-contain p-[5%] drop-shadow-[0_30px_40px_rgba(0,0,0,.5)]" />
        </>
      ) : project.image ? (
        <Image src={project.image.src} alt={project.image.alt} fill sizes={sizes} className="object-cover object-top" />
      ) : (
        <Mockup kind={project.mockup} />
      )}
      {project.placeholder && <SampleTag className="absolute left-3 top-3" />}
    </div>
  );
}

export function SampleTag({ className = '' }) {
  return (
    <span className={`rounded-full border border-white/15 bg-ink/70 px-2.5 py-1 text-[0.72rem] text-bone/80 backdrop-blur ${className}`} title="Sample entry — to be replaced with real work">
      Sample project
    </span>
  );
}
