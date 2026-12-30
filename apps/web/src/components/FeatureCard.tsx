interface FeatureCardProps {
  title: string;
  description: string;
  accentClassName: string;
}

export function FeatureCard({ title, description, accentClassName }: FeatureCardProps) {
  return (
    <article className="bg-surface border-line shadow-soft rounded-card border p-5">
      <span className={`mb-4 block h-2 w-10 rounded-pill ${accentClassName}`} aria-hidden="true" />
      <h2 className="text-body-lg font-bold">{title}</h2>
      <p className="text-ink-muted mt-2 text-sm">{description}</p>
    </article>
  );
}
