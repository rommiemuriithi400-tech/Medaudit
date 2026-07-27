interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle: string;
}

const SectionTitle = ({
  badge,
  title,
  subtitle,
}: SectionTitleProps) => {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      {badge && (
        <span className="rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
          {badge}
        </span>
      )}

      <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;