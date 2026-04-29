import { notFound, redirect } from 'next/navigation';
import Header from '@/components/Header';
import BackButton from '@/components/BackButton';
import PlaceForm from '@/components/PlaceForm';
import { getPlace } from '@/lib/data';
import { isAuthenticated } from '@/lib/auth';
import { updatePlaceAction } from '@/lib/actions';

export const dynamic = 'force-dynamic';

export default async function EditPlacePage({ params }) {
  if (!isAuthenticated()) redirect('/admin/login');
  const place = await getPlace(params.id);
  if (!place) notFound();

  return (
    <>
      <Header admin />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <BackButton href={`/admin/lugares/${place.id}`} label="Volver al lugar" />
        <div className="mt-4 mb-8">
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-1">
            Editar lugar
          </div>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight">
            {place.name}
          </h1>
        </div>
        <PlaceForm
          action={updatePlaceAction}
          submitLabel="Guardar cambios"
          initial={place}
        />
      </main>
    </>
  );
}
