'use client';
import { Trash2 } from 'lucide-react';
import { deletePlaceAction, deleteVoteAction } from '@/lib/actions';

export function DeletePlaceButton({ placeId, placeName }) {
  return (
    <form action={deletePlaceAction}>
      <input type="hidden" name="id" value={placeId} />
      <button
        type="submit"
        className="text-sm text-stone-500 hover:text-red-700 px-4 py-2 inline-flex items-center gap-1.5"
        onClick={(e) => {
          if (!confirm(`¿Eliminar "${placeName}" y todos sus votos? No se puede deshacer.`)) {
            e.preventDefault();
          }
        }}
      >
        <Trash2 size={14} /> Eliminar
      </button>
    </form>
  );
}

export function DeleteVoteButton({ voteId, placeId }) {
  return (
    <form action={deleteVoteAction} className="inline">
      <input type="hidden" name="id" value={voteId} />
      <input type="hidden" name="placeId" value={placeId} />
      <button
        type="submit"
        className="text-stone-400 hover:text-red-700 p-1.5"
        title="Eliminar voto"
        onClick={(e) => {
          if (!confirm('¿Eliminar este voto?')) {
            e.preventDefault();
          }
        }}
      >
        <Trash2 size={14} />
      </button>
    </form>
  );
}
