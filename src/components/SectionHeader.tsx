type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.28em] text-steel">{eyebrow}</p>
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-5xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-sm leading-7 text-steel md:text-base">{description}</p>
      ) : null}
    </div>
  );
}
