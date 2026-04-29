import { notFound } from 'next/navigation';
import { MapPin, Users } from 'lucide-react';
import Header from '@/components/Header';
import ScoreBadge from '@/components/ScoreBadge';
import SectionHeading from '@/components/SectionHeading';
import BackButton from '@/components/BackButton';
import { getPlace, getVotesForPlace, getMembersPublic } from '@/lib/data';
import { buildRanking } from '@/lib/ranking';
import { CRITERIA, verdict, formatDate } from '@/lib/constants';
import { voteAvg } from '@/lib/ranking';

export const revalidate = 60;

export default async function PlaceDetailPage({ params }) {
  const place = await getPlace(params.id);
  if (!place) notFound();

  const [votes, members] = await Promise.all([
    getVotesForPlace(place.id),
    getMembersPublic(),
  ]);

  // Build ranking just for this place to get computed avgs
  const [enriched] = buildRanking([place], votes);
  const memberById = (id) =>
    members.find((m) => m.id === id) || { name: 'Crítico', letter: '?' };

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton href="/lugares" label="Volver al listado" />

        <div className="mt-4 mb-8">
          <div className="text-[11px] uppercase tracking-[0.25em] text-stone-500 mb-2">
            {place.category}
            {place.price_range && ` · ${place.price_range}`}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl leading-[0.95] tracking-tight mb-3">
            {place.name}
          </h1>
          {place.address && (
            <div className="text-stone-600 text-sm flex items-center gap-1.5 mb-2">
              <MapPin size={14} /> {place.address}
            </div>
          )}
          {place.photo_url && (
            <img
              src={place.photo_url}
              alt={place.name}
              className="w-full max-h-[400px] object-cover rounded-2xl mt-4"
            />
          )}
          {place.notes && (
            <p className="text-stone-700 italic font-display text-lg leading-relaxed mt-4 border-l-2 border-[#7A1F1F] pl-4">
              {place.notes}
            </p>
          )}
        </div>

        {votes.length === 0 ? (
          <div className="bg-white border border-dashed border-stone-400 rounded-2xl p-8 text-center">
            <div className="font-display italic text-stone-600 text-lg">
              Aún sin veredicto.
            </div>
            <p className="text-sm text-stone-500 mt-2">
              Este lugar está en la lista de pendientes de los críticos.
            </p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6 border border-stone-200">
              <div className="flex items-center gap-6 mb-6">
                <ScoreBadge score={enriched.avg} size="lg" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                    Veredicto general
                  </div>
                  <div className="font-display text-2xl sm:text-3xl leading-tight">
                    {verdict(enriched.avg)}
                  </div>
                  <div className="text-xs text-stone-500 mt-1">
                    {votes.length} {votes.length === 1 ? 'crítico' : 'críticos'}
                  </div>
                </div>
              </div>
              <div className="space-y-2.5">
                {enriched.criteriaAvgs.map((c) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <div className="text-sm text-stone-700 flex-1">
                      {c.label}
                    </div>
                    <div className="flex-1 h-1.5 bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#7A1F1F]"
                        style={{ width: `${c.avg * 10}%` }}
                      />
                    </div>
                    <div className="font-display text-sm w-10 text-right tabular-nums">
                      {c.n > 0 ? c.avg.toFixed(1) : '—'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <SectionHeading number="✓" title="Votos individuales" />
            <div className="mt-4 space-y-3">
              {votes.map((v) => {
                const m = memberById(v.member_id);
                const avg = voteAvg(v.scores);
                return (
                  <div
                    key={v.id}
                    className="bg-white rounded-xl p-4 sm:p-5 border border-stone-200"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="font-display text-lg">{m.name}</div>
                        <div className="text-[11px] text-stone-500">
                          {formatDate(v.voted_at)}
                        </div>
                      </div>
                      <ScoreBadge score={avg} />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-sm">
                      {CRITERIA.map((c) => (
                        <div
                          key={c.id}
                          className="flex justify-between border-b border-stone-100 py-1"
                        >
                          <span className="text-stone-600 text-xs">
                            {c.label}
                          </span>
                          <span className="font-display tabular-nums">
                            {typeof v.scores?.[c.id] === 'number'
                              ? v.scores[c.id]
                              : '—'}
                          </span>
                        </div>
                      ))}
                    </div>
                    {v.comment && (
                      <div className="mt-3 pt-3 border-t border-stone-100">
                        <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">
                          Comentario propio
                        </div>
                        <p className="text-sm text-stone-700 italic font-display">
                          &ldquo;{v.comment}&rdquo;
                        </p>
                      </div>
                    )}
                    {v.table_notes && (
                      <div className="mt-3 pt-3 border-t border-stone-100">
                        <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1 flex items-center gap-1">
                          <Users size={10} /> Lo que dijo la mesa
                        </div>
                        <p className="text-sm text-stone-700 italic font-display">
                          &ldquo;{v.table_notes}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </>
  );
}
