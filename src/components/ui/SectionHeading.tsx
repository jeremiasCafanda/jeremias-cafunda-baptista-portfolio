interface SectionHeadingProps {
  index: string;
  label: string;
  heading: string;
  note?: string;
}

/** Editorial section header: technical label + monumental heading. */
export function SectionHeading({ index, label, heading, note }: SectionHeadingProps) {
  return (
    <div className="mb-14 md:mb-20">
      <p
        data-reveal
        className="mb-6 flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-muted"
      >
        <span className="text-accent">({index})</span>
        <span>{label}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </p>
      <h2 data-reveal className="display-section max-w-4xl text-balance">
        {heading}
      </h2>
      {note ? (
        <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          {note}
        </p>
      ) : null}
    </div>
  );
}
