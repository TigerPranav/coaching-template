type SectionHeadingProps = {
  badge: string;
  title: string;
  subtitle: string;
  centered?: boolean;
};

export function SectionHeading({ badge, title, subtitle, centered }: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
        {badge}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
        {subtitle}
      </p>
    </div>
  );
}
