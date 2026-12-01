import PageHeader from '@/components/ui/PageHeader';
import CourseCard from '@/components/courses/CourseCard';
import Button from '@/components/ui/Button';
import { courses } from '@/data/courses';

export const metadata = {
  title: 'My Courses',
  description: 'Practical courses in software development, product design and building with AI by Timothy Miyenseigha.',
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="My Courses"
        lead="Live, project-based cohorts in development, design, AI and security — taught through Flux Campus, the academy I founded."
        glow="rgba(217,70,195,0.18)"
        aside={<p className="t-small">Real tutors, real community and portfolio-ready projects. Each course opens its page on fluxcampus.org.</p>}
      />
      <section className="pb-[var(--section)]" aria-label="Courses">
        <div className="shell">
          <div className="grid gap-x-8 gap-y-24 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>

          <div className="mt-[var(--section)] grid gap-8 border-t hairline pt-16 md:grid-cols-12 md:items-end">
            <h2 className="t-h2 md:col-span-7">Training a team or a cohort?</h2>
            <div className="flex flex-col gap-6 md:col-span-4 md:col-start-9">
              <p className="text-ash">I run workshops and custom training through Flux Campus for schools, companies and communities.</p>
              <Button href="/hire?service=mentorship" className="self-start">
                Plan a training
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
