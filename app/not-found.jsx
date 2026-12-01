import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-32">
      <p className="t-mega text-bone/15">404</p>
      <h1 className="t-h2 mt-6">This page doesn’t exist.</h1>
      <p className="t-lead mt-4">The link may be old or mistyped.</p>
      <div className="mt-10 flex gap-3">
        <Button href="/">Go home</Button>
        <Button href="/portfolio" variant="line">See the work</Button>
      </div>
    </section>
  );
}
