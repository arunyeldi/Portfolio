type SectionHeadingProps = {
  number: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  number,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="section-label">
        {number} / {title}
      </p>
      {description && (
        <p className="mt-5 text-2xl font-medium leading-tight tracking-tight text-zinc-100 sm:text-3xl">
          {description}
        </p>
      )}
    </div>
  );
}
