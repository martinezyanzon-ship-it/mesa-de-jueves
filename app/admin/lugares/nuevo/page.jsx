import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import BackButton from '@/components/BackButton';
import { isAuthenticated } from '@/lib/auth';
import { createPlaceAction } from '@/lib/actions';
import { CATEGORIES, PRICE_RANGES } from '@/lib/constants';
import PlaceForm from '@/components/PlaceForm';

export const dynamic = 'force-dynamic';

export default function NewPlacePage() {
  if (!isAuthenticated()) redirect('/admin/login');

  return (
    <>
      <Header admin />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton href="/admin" label="Volver al panel" />
        <div className="mt-4 mb-8">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-1">
            Cargar un lugar
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            Sumemos un candidato
          </h1>
          <p className="text-stone-600 mt-1 font-display italic">
            Que sea memorable o que sea olvidable: lo importante es probarlo.
          </p>
        </div>
        <PlaceForm action={createPlaceAction} submitLabel="Guardar lugar" />
      </main>
    </>
  );
}
