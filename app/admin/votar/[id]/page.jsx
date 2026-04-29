import { notFound, redirect } from 'next/navigation';
import Header from '@/components/Header';
import BackButton from '@/components/BackButton';
import { getPlace, getVotesForPlace, getMembersAdmin } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';
import VoteForm from '@/components/VoteForm';

export const dynamic = 'force-dynamic';

export default async function VotePage({ params, searchParams }) {
  if (!isAuthenticated()) redirect('/admin/login');

  const place = await getPlace(params.id);
  if (!place) notFound();

  const [votes, members] = await Promise.all([
    getVotesForPlace(place.id),
    getMembersAdmin(),
  ]);

  if (members.length === 0) {
    return (
      <>
        <Header admin />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-12 text-center">
          <p className="text-stone-700 mb-4">
            Primero hay que cargar críticos en Ajustes.
          </p>
        </main>
      </>
    );
  }

  const requestedMemberId = searchParams?.member;
  const initialMember =
    members.find((m) => m.id === requestedMemberId) || members[0];
  const existingVote = votes.find((v) => v.member_id === initialMember.id);

  return (
    <>
      <Header admin />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton
          href={`/admin/lugares/${place.id}`}
          label="Volver al lugar"
        />
        <div className="mt-4 mb-6">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-1">
            {existingVote ? 'Editando voto' : 'Nuevo voto'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            {place.name}
          </h1>
        </div>

        <VoteForm
          place={place}
          members={members}
          votes={votes}
          initialMemberId={initialMember.id}
        />
      </main>
    </>
  );
}
