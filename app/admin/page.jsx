import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus, Settings, LogOut, Utensils } from 'lucide-react';
import Header from '@/components/Header';
import SectionHeading from '@/components/SectionHeading';
import { RankRow, PendingCard } from '@/components/PlaceCards';
import { getPlaces, getVotes } from '@/lib/data';
import { buildRanking } from '@/lib/ranking';
import { isAuthenticated } from '@/lib/auth';
import { logoutAction } from '@/lib/actions';

export const dynamic = 'force-dynamic';

export default async function AdminHomePage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const [places, votes] = await Promise.all([getPlaces(), getVotes()]);
  const ranking = buildRanking(places, votes);
  const visited = ranking.filter((p) => p.voteCount > 0);
  const pending = places.filter(
    (p) => !votes.some((v) => v.place_id === p.id)
  );

  return (
    <>
      <Header admin />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-28">
        <div className="mb-8">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2">
            Sala de redacción
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            Buenas, crítico.
          </h1>
          <p className="text-stone-600 font-display italic mt-1">
            Cargá un lugar nuevo o emití un veredicto.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-10">
          <Link
            href="/admin/lugares/nuevo"
            className="bg-[#7A1F1F] text-[#F5EFE0] rounded-2xl p-5 hover:bg-[#5e1717] transition"
          >
            <Plus size={22} className="mb-3" />
            <div className="font-display text-xl leading-tight">
              Cargar lugar
            </div>
            <div className="text-xs opacity-80 mt-1">
              Sumar uno nuevo a la lista
            </div>
          </Link>
          <Link
            href="/admin/ajustes"
            className="bg-white border border-stone-300 rounded-2xl p-5 hover:border-[#7A1F1F] transition"
          >
            <Settings size={22} className="mb-3 text-[#7A1F1F]" />
            <div className="font-display text-xl leading-tight">Críticos</div>
            <div className="text-xs text-stone-600 mt-1">Renombrar paladares</div>
          </Link>
        </div>

        {pending.length > 0 && (
          <section className="mb-10">
            <SectionHeading
              number="01"
              title="Pendientes de probar"
              subtitle={`${pending.length} sin veredicto`}
            />
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              {pending.map((p) => (
                <PendingCard
                  key={p.id}
                  place={p}
                  href={`/admin/lugares/${p.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {visited.length > 0 && (
          <section className="mb-10">
            <SectionHeading
              number="02"
              title="Ranking actual"
              subtitle={`${visited.length} evaluados`}
            />
            <div className="mt-4 space-y-2">
              {visited.map((p, i) => (
                <RankRow
                  key={p.id}
                  place={p}
                  rank={i + 1}
                  href={`/admin/lugares/${p.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {places.length === 0 && (
          <div className="text-center py-12 text-stone-500 italic font-display text-lg">
            La mesa todavía está vacía. Cargá el primer lugar.
          </div>
        )}

        <div className="border-t border-stone-300 pt-6 mt-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm text-stone-600 hover:text-[#7A1F1F]"
          >
            Ver sitio público →
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-sm text-stone-500 hover:text-red-700 inline-flex items-center gap-1.5"
            >
              <LogOut size={14} /> Salir
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
