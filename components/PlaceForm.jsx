'use client';
import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { CATEGORIES, PRICE_RANGES } from '@/lib/constants';

function Field({ label, required, children, hint }) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-600 mb-2">
        {label} {required && <span className="text-[#7A1F1F]">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-stone-500 mt-1.5">{hint}</p>}
    </div>
  );
}

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-[#7A1F1F] text-[#F5EFE0] py-4 rounded-xl font-medium hover:bg-[#5e1717] disabled:opacity-40 transition"
    >
      {pending ? 'Guardando…' : label}
    </button>
  );
}

export default function PlaceForm({
  action,
  submitLabel = 'Guardar',
  initial = {},
}) {
  const [name, setName] = useState(initial.name || '');
  const [category, setCategory] = useState(initial.category || CATEGORIES[0]);
  const [priceRange, setPriceRange] = useState(initial.price_range || '');
  const [address, setAddress] = useState(initial.address || '');
  const [notes, setNotes] = useState(initial.notes || '');
  const [photoPreview, setPhotoPreview] = useState(initial.photo_url || null);

  function onPhotoChange(e) {
    const f = e.target.files?.[0];
    if (f) setPhotoPreview(URL.createObjectURL(f));
  }

  return (
    <form action={action} className="space-y-5" encType="multipart/form-data">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}

      <Field label="Nombre del lugar" required>
        <input
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. La Casona de Don Julio"
          className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none"
        />
      </Field>

      <Field label="Foto (opcional)" hint="JPG o PNG. Mejor si es horizontal.">
        <div className="flex items-center gap-4">
          {photoPreview && (
            <img
              src={photoPreview}
              alt="vista previa"
              className="w-24 h-24 object-cover rounded-xl border border-stone-300"
            />
          )}
          <label className="cursor-pointer bg-white border border-stone-300 rounded-xl px-4 py-3 hover:border-[#7A1F1F] transition flex-1 text-sm text-stone-700">
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={onPhotoChange}
              className="hidden"
            />
            {photoPreview
              ? 'Cambiar foto'
              : 'Elegir foto desde el dispositivo'}
          </label>
        </div>
      </Field>

      <Field label="Categoría" required>
        <input type="hidden" name="category" value={category} />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-sm border transition ${
                category === c
                  ? 'bg-[#7A1F1F] text-[#F5EFE0] border-[#7A1F1F]'
                  : 'bg-white border-stone-300 hover:border-[#7A1F1F]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Rango de precio (opcional)">
        <input type="hidden" name="priceRange" value={priceRange} />
        <div className="flex gap-2">
          {PRICE_RANGES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriceRange(priceRange === p ? '' : p)}
              className={`flex-1 py-3 rounded-xl border font-display text-lg transition ${
                priceRange === p
                  ? 'bg-[#7A1F1F] text-[#F5EFE0] border-[#7A1F1F]'
                  : 'bg-white border-stone-300 hover:border-[#7A1F1F]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Dirección (opcional)">
        <input
          name="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Av. Ignacio de la Roza 1234"
          className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none"
        />
      </Field>

      <Field label="Notas (opcional)" hint="Recomendaciones, contexto, lo que sea.">
        <textarea
          name="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Ej. recomendado por Irina, ir el viernes que hay música en vivo"
          className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none resize-none"
        />
      </Field>

      <SubmitButton label={submitLabel} />
    </form>
  );
}
