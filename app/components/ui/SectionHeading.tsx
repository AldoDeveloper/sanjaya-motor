
interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

function SectionHeading({ eyebrow, title, description } : SectionHeadingProps) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12" data-reveal>
      <p className="text-2xl sm:text-4xl font-black uppercase tracking-[0.18em] text-[#0F4CFF]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
};

export default SectionHeading;