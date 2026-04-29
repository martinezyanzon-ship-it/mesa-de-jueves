import Link from 'next/link';
import { Plus, Utensils } from 'lucide-react';
import Header from '@/components/Header';
import SectionHeading from '@/components/SectionHeading';
import { PodiumCard, PendingCard } from '@/components/PlaceCards';
import { getPlaces, getVotes } from '@/lib/data';
import { buildRanking } from '@/lib/ranking';
import { formatDate } from '@/lib/constants';

export const revalidate = 60;

export default async function HomePage() {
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
        <div className="space-y-12">
          {/* Hero */}
          <section>
            <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2">
              Vol. {String(votes.length).padStart(2, '0')} ·{' '}
              {formatDate(new Date().toISOString())}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-tight mb-3">
              La cocina de San Juan,
              <br />
              <span className="italic text-[#7A1F1F]">tribunal de la mesa.</span>
            </h1>
            <p className="text-stone-700 max-w-xl text-lg">
              {visited.length === 0
                ? 'Todavía no hay veredictos publicados. Los críticos están afilando los cubiertos.'
                : `${visited.length} ${
                    visited.length === 1
                      ? 'lugar evaluado'
                      : 'lugares evaluados'
                  } · ${votes.length} ${
                    votes.length === 1 ? 'voto' : 'votos'
                  } emitidos.`}
            </p>
          </section>

          {/* Top 3 */}
          {visited.length > 0 && (
            <section>
              <SectionHeading number="01" title="El podio" />
              <div className="space-y-3 mt-5">
                {visited.slice(0, 3).map((p, i) => (
                  <PodiumCard
                    key={p.id}
                    place={p}
                    rank={i + 1}
                    href={`/lugares/${p.id}`}
                  />
                ))}
              </div>
              {visited.length > 3 && (
                <Link
                  href="/lugares"
                  className="mt-4 inline-block text-sm text-[#7A1F1F] underline underline-offset-4 hover:no-underline"
                >
                  Ver el ranking completo →
                </Link>
              )}
            </section>
          )}

          {/* Por visitar */}
          {pending.length > 0 && (
            <section>
              <SectionHeading
                number="02"
                title="En la lista"
                subtitle="Por visitar"
              />
              <div className="grid sm:grid-cols-2 gap-3 mt-5">
                {pending.slice(0, 4).map((p) => (
                  <PendingCard
                    key={p.id}
                    place={p}
                    href={`/lugares/${p.id}`}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Footer */}
          <section className="pt-8 border-t border-stone-300">
            <p className="font-display italic text-stone-600 text-lg leading-relaxed mb-2">
              Mesa de Jueves es una crónica gastronómica anónima de San Juan,
              Argentina. Cada semana, dos paladares prueban un lugar y emiten su
              veredicto sin que nadie sepa quiénes son.
            </p>
            <p className="text-xs text-stone-500 mt-4">
              <Link href="/lugares" className="hover:text-[#7A1F1F]">
                Ver todos los lugares
              </Link>
              {' · '}
              <Link href="/admin/login" className="hover:text-[#7A1F1F]">
                Sala de redacción
              </Link>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
