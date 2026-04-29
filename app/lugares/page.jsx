import Header from '@/components/Header';
import SectionHeading from '@/components/SectionHeading';
import { RankRow, PendingCard } from '@/components/PlaceCards';
import BackButton from '@/components/BackButton';
import { getPlaces, getVotes } from '@/lib/data';
import { buildRanking } from '@/lib/ranking';

export const revalidate = 60;

export default async function PlacesPage() {
  const [places, votes] = await Promise.all([getPlaces(), getVotes()]);
  const ranking = buildRanking(places, votes);
  const visited = ranking.filter((p) => p.voteCount > 0);
  const pending = places.filter(
    (p) => !votes.some((v) => v.place_id === p.id)
  );

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <div className="mb-2">
          <BackButton href="/" label="Volver al inicio" />
        </div>
        <div className="mb-8 mt-3">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2">
            Listado completo
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            Todos los lugares
          </h1>
        </div>

        {visited.length > 0 && (
          <section className="mb-10">
            <SectionHeading
              number="A"
              title="Ranking"
              subtitle={`${visited.length} evaluados`}
            />
            <div className="mt-4 space-y-2">
              {visited.map((p, i) => (
                <RankRow
                  key={p.id}
                  place={p}
                  rank={i + 1}
                  href={`/lugares/${p.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {pending.length > 0 && (
          <section className="mb-10">
            <SectionHeading
              number="B"
              title="Pendientes"
              subtitle={`${pending.length} por probar`}
            />
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {pending.map((p) => (
                <PendingCard
                  key={p.id}
                  place={p}
                  href={`/lugares/${p.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {places.length === 0 && (
          <div className="text-center py-12 text-stone-500 italic font-display text-lg">
            Aún no hay lugares cargados.
          </div>
        )}
      </main>
    </>
  );
}
