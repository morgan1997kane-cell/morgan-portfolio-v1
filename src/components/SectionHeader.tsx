type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between lg:mb-14">
      <div>
        <p className="mb-3 text-xs uppercase leading-6 tracking-[0.22em] text-steel md:mb-4">{eyebrow}</p>
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-mist md:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-sm leading-7 text-steel md:text-base md:leading-8">{description}</p>
      ) : null}
    </div>
  );
}
