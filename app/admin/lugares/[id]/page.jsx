import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Users, Plus, Pencil } from 'lucide-react';
import Header from '@/components/Header';
import ScoreBadge from '@/components/ScoreBadge';
import SectionHeading from '@/components/SectionHeading';
import BackButton from '@/components/BackButton';
import { DeletePlaceButton, DeleteVoteButton } from '@/components/AdminButtons';
import { getPlace, getVotesForPlace, getMembersAdmin } from '@/lib/data';
import { buildRanking, voteAvg } from '@/lib/ranking';
import { CRITERIA, verdict, formatDate } from '@/lib/constants';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminPlaceDetailPage({ params }) {
  if (!isAuthenticated()) redirect('/admin/login');

  const place = await getPlace(params.id);
  if (!place) notFound();

  const [votes, members] = await Promise.all([
    getVotesForPlace(place.id),
    getMembersAdmin(),
  ]);
  const [enriched] = buildRanking([place], votes);
  const memberById = (id) =>
    members.find((m) => m.id === id) || { name: 'Crítico desconocido' };

  const votedMemberIds = new Set(votes.map((v) => v.member_id));
  const membersToVote = members.filter((m) => !votedMemberIds.has(m.id));

  return (
    <>
      <Header admin />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton href="/admin" label="Volver al panel" />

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
              className="w-full max-h-[300px] object-cover rounded-2xl mt-4"
            />
          )}
          {place.notes && (
            <p className="text-stone-700 italic font-display text-lg leading-relaxed mt-4 border-l-2 border-[#7A1F1F] pl-4">
              {place.notes}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/admin/lugares/${place.id}/editar`}
              className="text-sm bg-white border border-stone-300 px-4 py-2 rounded-full hover:border-[#7A1F1F] inline-flex items-center gap-1.5"
            >
              <Pencil size={14} /> Editar lugar
            </Link>
            <DeletePlaceButton placeId={place.id} placeName={place.name} />
          </div>
        </div>

        {votes.length > 0 && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 mb-8 border border-stone-200">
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
                  <div className="text-sm text-stone-700 flex-1">{c.label}</div>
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
        )}

        {membersToVote.length > 0 && (
          <div className="mb-8">
            <SectionHeading number="✎" title="Falta votar" />
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {membersToVote.map((m) => (
                <Link
                  key={m.id}
                  href={`/admin/votar/${place.id}?member=${m.id}`}
                  className="bg-[#7A1F1F]/5 border border-[#7A1F1F]/30 rounded-xl p-4 hover:bg-[#7A1F1F]/10 transition flex items-center justify-between"
                >
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
                      Pendiente
                    </div>
                    <div className="font-display text-lg">{m.name}</div>
                  </div>
                  <Plus size={20} className="text-[#7A1F1F]" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {votes.length > 0 && (
          <>
            <SectionHeading number="✓" title="Votos emitidos" />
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
                      <div className="flex items-center gap-2">
                        <ScoreBadge score={avg} />
                        <Link
                          href={`/admin/votar/${place.id}?member=${v.member_id}`}
                          className="text-stone-400 hover:text-[#7A1F1F] p-1.5"
                          title="Editar voto"
                        >
                          <Pencil size={14} />
                        </Link>
                        <DeleteVoteButton voteId={v.id} placeId={place.id} />
                      </div>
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

        {votes.length === 0 && membersToVote.length === 0 && (
          <p className="text-stone-500 italic">
            No hay críticos cargados. Andá a Ajustes para sumarlos.
          </p>
        )}
      </main>
    </>
  );
}
