export default function ScoreBadge({ score, size = 'md' }) {
  const sz =
    size === 'lg'
      ? 'w-24 h-24 text-4xl'
      : size === 'sm'
      ? 'w-10 h-10 text-sm'
      : 'w-14 h-14 text-xl';
  const color =
    score >= 8
      ? 'bg-[#7A1F1F] text-[#F5EFE0]'
      : score >= 6
      ? 'bg-[#D4A537] text-stone-900'
      : score >= 4
      ? 'bg-stone-300 text-stone-800'
      : 'bg-stone-200 text-stone-500';
  return (
    <div
      className={`${sz} ${color} rounded-full flex items-center justify-center font-display font-semibold flex-shrink-0`}
    >
      {score > 0 ? score.toFixed(1) : '—'}
    </div>
  );
}
