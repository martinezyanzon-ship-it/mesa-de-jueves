import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import BackButton from '@/components/BackButton';
import { getMembersAdmin } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';
import MemberRow from '@/components/MemberRow';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const members = await getMembersAdmin();

  return (
    <>
      <Header admin />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton href="/admin" label="Volver al panel" />
        <div className="mt-4 mb-8">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-1">
            Ajustes
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            Críticos
          </h1>
          <p className="text-stone-600 mt-1 font-display italic">
            Renombrá los paladares. En el sitio público siempre se ven como
            &ldquo;Crítico A&rdquo;, &ldquo;Crítico B&rdquo;.
          </p>
        </div>

        <div className="space-y-3">
          {members.map((m) => (
            <MemberRow key={m.id} member={m} />
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-stone-300 text-xs text-stone-500 leading-relaxed">
          <p className="mb-2">
            <strong className="text-stone-700">Importante:</strong> los nombres
            de los críticos sólo los ves vos y tu compañero acá adentro. Para el
            público se muestran como &ldquo;Crítico A&rdquo; y &ldquo;Crítico
            B&rdquo;, manteniendo la identidad anónima.
          </p>
          <p>
            Para agregar o quitar críticos hace falta editar la base de datos en
            Supabase directamente. Pedime y te paso el SQL.
          </p>
        </div>
      </main>
    </>
  );
}
