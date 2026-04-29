'use client';
import { useState, useMemo } from 'react';
import { useFormStatus } from 'react-dom';
import { CRITERIA } from '@/lib/constants';
import { submitVoteAction } from '@/lib/actions';
import ScoreBadge from './ScoreBadge';

function SubmitButton({ editing }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-[#7A1F1F] text-[#F5EFE0] py-4 rounded-xl font-medium hover:bg-[#5e1717] disabled:opacity-40 transition"
    >
      {pending
        ? 'Guardando…'
        : editing
        ? 'Guardar cambios'
        : 'Emitir voto'}
    </button>
  );
}

export default function VoteForm({ place, members, votes, initialMemberId }) {
  const [memberId, setMemberId] = useState(initialMemberId);

  const existingVote = useMemo(
    () => votes.find((v) => v.member_id === memberId),
    [votes, memberId]
  );

  const initialScores = useMemo(() => {
    if (existingVote?.scores) {
      return Object.fromEntries(
        CRITERIA.map((c) => [c.id, existingVote.scores[c.id] ?? 7])
      );
    }
    return Object.fromEntries(CRITERIA.map((c) => [c.id, 7]));
  }, [existingVote]);

  const [scores, setScores] = useState(initialScores);
  const [comment, setComment] = useState(existingVote?.comment || '');
  const [tableNotes, setTableNotes] = useState(existingVote?.table_notes || '');

  // Reset when member changes
  const [trackedMember, setTrackedMember] = useState(memberId);
  if (trackedMember !== memberId) {
    setTrackedMember(memberId);
    setScores(initialScores);
    setComment(existingVote?.comment || '');
    setTableNotes(existingVote?.table_notes || '');
  }

  const avg =
    Object.values(scores).reduce((a, b) => a + b, 0) / CRITERIA.length;

  return (
    <form action={submitVoteAction} className="space-y-6">
      <input type="hidden" name="placeId" value={place.id} />
      <input type="hidden" name="memberId" value={memberId} />

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200">
        <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-600 mb-3">
          ¿Quién vota?
        </label>
        <div className="flex flex-wrap gap-2">
          {members.map((m) => {
            const hasVote = votes.some((v) => v.member_id === m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMemberId(m.id)}
                className={`px-4 py-2 rounded-full border transition ${
                  memberId === m.id
                    ? 'bg-[#7A1F1F] text-[#F5EFE0] border-[#7A1F1F]'
                    : 'bg-white border-stone-300 hover:border-[#7A1F1F]'
                }`}
              >
                {m.name}
                {hasVote && memberId !== m.id && (
                  <span className="ml-1.5 text-[10px] opacity-60">✓</span>
                )}
              </button>
            );
          })}
        </div>
        {existingVote && (
          <p className="text-xs text-stone-500 mt-3 italic">
            Ya hay un voto cargado para este crítico. Si guardás, se actualiza.
          </p>
        )}
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200">
        <div className="flex items-center justify-between mb-5">
          <div className="text-[11px] uppercase tracking-[0.2em] text-stone-600">
            Calificá del 1 al 10
          </div>
          <div className="flex items-center gap-2">
            <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
              Promedio
            </div>
            <ScoreBadge score={avg} />
          </div>
        </div>
        <div className="space-y-5">
          {CRITERIA.map((c) => (
            <div key={c.id}>
              <div className="flex items-baseline justify-between mb-1.5">
                <label className="text-sm">{c.label}</label>
                <span className="font-display text-2xl text-[#7A1F1F] tabular-nums leading-none">
                  {scores[c.id]}
                </span>
              </div>
              <input
                type="range"
                name={`score_${c.id}`}
                min="1"
                max="10"
                step="1"
                value={scores[c.id]}
                onChange={(e) =>
                  setScores({ ...scores, [c.id]: parseInt(e.target.value) })
                }
                className="w-full"
              />
              <div className="flex justify-between text-[9px] uppercase tracking-wider text-stone-400 mt-0.5">
                <span>flojo</span>
                <span>regular</span>
                <span>excelente</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200 space-y-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-600 mb-2">
            Tu comentario (opcional)
          </label>
          <textarea
            name="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Lo que opinás vos del lugar."
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none resize-none text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-600 mb-2">
            Lo que dijo la mesa (opcional)
          </label>
          <textarea
            name="tableNotes"
            value={tableNotes}
            onChange={(e) => setTableNotes(e.target.value)}
            rows={3}
            placeholder="Anotá acá lo que comentaron los demás comensales que vinieron pero no votan formalmente."
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none resize-none text-sm"
          />
          <p className="text-[11px] text-stone-500 mt-2 italic">
            Útil cuando viene gente al jueves que no vota pero opina.
          </p>
        </div>
      </div>

      <SubmitButton editing={!!existingVote} />
    </form>
  );
}
