import Link from 'next/link';
import ScoreBadge from './ScoreBadge';

export function PodiumCard({ place, rank, href }) {
  const medals = ['⓵', '⓶', '⓷'];
  return (
    <Link
      href={href}
      className="block bg-white border border-stone-200 rounded-2xl p-5 hover:border-[#7A1F1F] transition flex items-center gap-4 overflow-hidden"
    >
      <div className="font-display text-5xl text-[#7A1F1F] leading-none w-12 flex-shrink-0">
        {medals[rank - 1]}
      </div>
      {place.photo_url && (
        <img
          src={place.photo_url}
          alt={place.name}
          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
          {place.category}
          {place.price_range && ` · ${place.price_range}`}
        </div>
        <div className="font-display text-xl sm:text-2xl leading-tight truncate">
          {place.name}
        </div>
        <div className="text-xs text-stone-500 mt-0.5">
          {place.voteCount} {place.voteCount === 1 ? 'crítico' : 'críticos'}
        </div>
      </div>
      <ScoreBadge score={place.avg} />
    </Link>
  );
}

export function PendingCard({ place, href }) {
  return (
    <Link
      href={href}
      className="block bg-white/60 border border-dashed border-stone-400 rounded-xl p-4 hover:bg-white hover:border-[#7A1F1F] transition"
    >
      {place.photo_url && (
        <img
          src={place.photo_url}
          alt={place.name}
          className="w-full h-32 rounded-lg object-cover mb-3"
        />
      )}
      <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">
        {place.category}
      </div>
      <div className="font-display text-lg leading-tight">{place.name}</div>
      {place.notes && (
        <div className="text-xs text-stone-600 mt-1 line-clamp-2">
          {place.notes}
        </div>
      )}
    </Link>
  );
}

export function RankRow({ place, rank, href }) {
  return (
    <Link
      href={href}
      className="block bg-white border border-stone-200 rounded-xl p-4 hover:border-[#7A1F1F] transition flex items-center gap-3"
    >
      <div className="font-display text-2xl text-stone-400 w-8 text-center flex-shrink-0">
        {String(rank).padStart(2, '0')}
      </div>
      {place.photo_url && (
        <img
          src={place.photo_url}
          alt=""
          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="font-display text-lg leading-tight truncate">
          {place.name}
        </div>
        <div className="text-[11px] uppercase tracking-wider text-stone-500">
          {place.category}
          {place.price_range && ` · ${place.price_range}`} · {place.voteCount}{' '}
          {place.voteCount === 1 ? 'voto' : 'votos'}
        </div>
      </div>
      <ScoreBadge score={place.avg} />
    </Link>
  );
}
