import Link from "next/link";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="section texture-cream">
      <Container className="py-24 text-center">
        <p className="eyebrow mx-auto mb-4 justify-center">404</p>
        <h1 className="display-lg font-bold text-ink">This page has gone off-season</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
          The page you were after isn&apos;t here — but the fresh stuff is.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn btn-primary">Back to home</Link>
        </div>
      </Container>
    </section>
  );
}
