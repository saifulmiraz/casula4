import Container from "@/components/ui/Container";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="texture-cream border-b border-line">
      <Container className="py-14 md:py-20">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="display-lg font-bold text-ink balance">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg text-ink-soft">{intro}</p>}
        </div>
      </Container>
    </section>
  );
}
