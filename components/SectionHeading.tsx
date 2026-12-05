type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <p
          className={`text-sm uppercase tracking-[0.24em] ${
            light ? "text-white/70" : "text-[var(--accent)]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`serif mt-3 text-4xl leading-tight md:text-5xl ${
          light ? "text-white" : ""
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 ${
            light ? "text-white/70" : "text-[var(--muted)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}