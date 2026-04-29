export default function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="border-b border-stone-300 pb-3">
      <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-1">
        {number}
        {subtitle && ` · ${subtitle}`}
      </div>
      <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
        {title}
      </h2>
    </div>
  );
}
