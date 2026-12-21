interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center max-w-3xl" : "max-w-3xl";

  return (
    <div className={alignment}>
      <p className="inline-flex items-center gap-2 rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A73E8]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1A73E8]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3.5 text-3xl font-bold tracking-tight text-[#202124] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#5F6368] md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
