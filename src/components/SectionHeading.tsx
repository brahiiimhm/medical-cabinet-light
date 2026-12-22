interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
  align?: 'start' | 'center';
}

export function SectionHeading({ eyebrow, title, subtitle, id, align = 'start' }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-start';
  return (
    <div className={`flex max-w-2xl flex-col gap-2 ${alignClass}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 id={id} className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="text-sm leading-relaxed text-body">{subtitle}</p> : null}
    </div>
  );
}
